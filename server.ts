import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_FILE = path.join(__dirname, "data", "payments.json");

// Helper function to read payments
function readPayments() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      // Return empty array if file doesn't exist
      return [];
    }
    const data = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading payments data:", err);
    return [];
  }
}

// Helper function to write payments
function writePayments(payments: any[]) {
  try {
    const parentDir = path.dirname(DATA_FILE);
    if (!fs.existsSync(parentDir)) {
      fs.mkdirSync(parentDir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(payments, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Error writing payments data:", err);
    return false;
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser
  app.use(express.json());

  // === PAYMENT GET AND POST API ===

  // GET: Fetch list of all transactions
  app.get("/api/payments", (req, res) => {
    try {
      const payments = readPayments();
      // Sort payments by date descending so the newest appear first
      payments.sort((a: any, b: any) => new Date(b.data).getTime() - new Date(a.data).getTime());
      res.json(payments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch payments database" });
    }
  });

  // POST: Record a new payment transaction
  app.post("/api/payments", (req, res) => {
    try {
      const {
        clienteNome,
        clienteEmail,
        clienteCep,
        clienteEndereco,
        itens,
        metodoPagamento,
        subtotal,
        desconto,
        total,
        detalhes
      } = req.body;

      if (!clienteNome || !itens || itens.length === 0 || !metodoPagamento || total === undefined) {
        return res.status(400).json({ error: "Missing required transaction fields" });
      }

      // Generate a nice payment transaction ID
      const randomID = Math.floor(10000 + Math.random() * 90000);
      const transactionId = `PAY-${randomID}-LPS`;

      const newPayment = {
        id: transactionId,
        data: new Date().toISOString(),
        clienteNome,
        clienteEmail: clienteEmail || "cliente@lopes.com",
        clienteCep: clienteCep || "66000-000",
        clienteEndereco: clienteEndereco || "Balcão / Retirada física",
        itens,
        metodoPagamento,
        subtotal,
        desconto: desconto || 0,
        total,
        status: metodoPagamento === "dinheiro" ? "pendente" : "aprovado",
        detalhes: detalhes || {}
      };

      const payments = readPayments();
      payments.push(newPayment);
      writePayments(payments);

      res.status(201).json(newPayment);
    } catch (error) {
      res.status(500).json({ error: "Failed to persist new payment transaction" });
    }
  });

  // DELETE: Simulate a transaction reverse / refund (estornar)
  app.delete("/api/payments/:id", (req, res) => {
    try {
      const { id } = req.params;
      const payments = readPayments();
      const index = payments.findIndex((p: any) => p.id === id);

      if (index === -1) {
        return res.status(404).json({ error: "Transaction not found" });
      }

      payments[index].status = "estornado";
      writePayments(payments);
      res.json(payments[index]);
    } catch (error) {
      res.status(500).json({ error: "Failed to process transaction refund" });
    }
  });

  // === VITE MIDDLEWARE CONFIG ===
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

startServer();
