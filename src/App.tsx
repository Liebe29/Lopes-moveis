import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShoppingCart, 
  ShoppingBag, 
  MapPin, 
  Calendar, 
  Search, 
  X, 
  Check, 
  Moon, 
  Sun, 
  Sparkles,
  Info,
  CheckCircle,
  Truck,
  Trash2,
  DollarSign,
  CreditCard,
  QrCode,
  Coins,
  ChevronRight,
  ArrowRight,
  AlertCircle
} from "lucide-react";
import LopesLogo from "./components/LopesLogo";
import ProductCard from "./components/ProductCard";
import { Product, CartItem, Address } from "./types";

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    nome: "Mesa de Jantar em Madeira Maciça",
    precoBase: 1849.90,
    icone: "Table",
    rating: 5,
    categoria: "moveis",
    descricao: "Mesa de altíssima qualidade fabricada com madeira de lei maciça. Acabamento rústico encerado, ideal para reunir até 8 pessoas com elegância.",
    destaque: true,
    freteGratis: true,
  },
  {
    id: 2,
    nome: "Painel Home Suspenso em MDF",
    precoBase: 899.00,
    icone: "Tv",
    rating: 4,
    categoria: "moveis",
    descricao: "Painel suspenso projetado com fiação interna inteligente e nichos em madeira MDF cor nogal texturizado, agregando requinte à sua sala.",
    destaque: true,
    freteGratis: true,
  },
  {
    id: 3,
    nome: "Guarda-Roupa Planejado Elegance",
    precoBase: 3499.00,
    icone: "Cupboard",
    rating: 5,
    categoria: "moveis",
    descricao: "Módulo completo de armário de casal sob medida com 6 portas lisas, dobradiças metálicas com amortecimento silencioso e cabideiros de alta resistência.",
    destaque: true,
    freteGratis: true,
  },
  {
    id: 4,
    nome: "Laje Pré-Moldada Treliçada (m²)",
    precoBase: 119.90,
    icone: "Layers",
    rating: 4,
    categoria: "construcao",
    descricao: "Lajes completas de concreto estruturado resistente com blocos de EPS (isopor). Oferece máxima leveza física, isolamento térmico e economia.",
    destaque: false,
    freteGratis: false,
  },
  {
    id: 5,
    nome: "Muro Pré-Moldado Reforçado (m linear)",
    precoBase: 249.00,
    icone: "Shield",
    rating: 5,
    categoria: "construcao",
    descricao: "Muro frisado de concreto armado de alto impacto. Rapidez milimétrica na instalação e encaixes blindados para isolamento de perímetros.",
    destaque: true,
    freteGratis: false,
  },
  {
    id: 6,
    nome: "Compensado Naval Multi-Selado 15mm",
    precoBase: 149.90,
    icone: "Grid",
    rating: 3,
    categoria: "construcao",
    descricao: "Chapa de alta espessura tratada com resina naval impermeável. Excelente para formas de concreto, divisórias ou tapumes externos.",
    destaque: false,
    freteGratis: false,
  }
];

export default function App() {
  const [themeMode, setThemeMode] = useState<"light" | "dark">("light");
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [ratings, setRatings] = useState<Record<number, number>>({});
  
  // Dynamic countdown timer for daily promotions
  const [countdown, setCountdown] = useState({ hours: 4, minutes: 32, seconds: 15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 4, minutes: 32, seconds: 15 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleTheme = () => setThemeMode(prev => prev === "light" ? "dark" : "light");

  
  // Search state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"todos" | "moveis" | "construcao">("todos");

  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("lopes_cart_v2");
    return saved ? JSON.parse(saved) : [];
  });
  const [cartOpen, setCartOpen] = useState(false);

  // Delivery & Correios via Cep State
  const [address, setAddress] = useState<Address>(() => {
    const saved = localStorage.getItem("lopes_address_v2");
    return saved ? JSON.parse(saved) : { cep: "", rua: "", numero: "", bairro: "", cidade: "", uf: "" };
  });
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [cepLoading, setCepLoading] = useState(false);
  const [deliveryInfo, setDeliveryInfo] = useState<{ dias: number; dataEstimativa: string } | null>(null);

  // Discount Coupons
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscountPercent, setAppliedDiscountPercent] = useState<number>(0);
  const [couponFeedback, setCouponFeedback] = useState("");

  // Checkout modal faturamento states
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"buyer" | "payment" | "simulating" | "success">("buyer");
  
  // Payment dynamic configuration
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "cartao" | "dinheiro">("pix");
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");

  // Payment inputs
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [isCardBack, setIsCardBack] = useState(false); // flips card on CVV focus
  const [cardInstallments, setCardInstallments] = useState("1");
  const [cashAmountSpecified, setCashAmountSpecified] = useState("");

  // Card brand detection based on starting digits
  const getCardBrand = (num: string) => {
    const clean = num.replace(/\D/g, "");
    if (clean.startsWith("4")) return "Visa";
    if (clean.startsWith("5")) return "Mastercard";
    if (clean.startsWith("3")) return "Amex";
    if (clean.startsWith("6")) return "Elo";
    return "Cartão";
  };
  const cardBrand = getCardBrand(cardNumber);


  // Simulated indicators
  const [pixStatusStep, setPixStatusStep] = useState(0);
  const [toast, setToast] = useState<{ message: string; type: "success" | "warning" | "info" } | null>(null);

  // Trigger Local Storage shifts
  useEffect(() => {
    localStorage.setItem("lopes_cart_v2", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("lopes_address_v2", JSON.stringify(address));
    recalculateDeliveryPrediction();
  }, [address]);

  // Recalculate timeframe dynamically using CEP digits
  const recalculateDeliveryPrediction = () => {
    const numbersOnly = address.cep.replace(/\D/g, "");
    if (numbersOnly.length !== 8) {
      setDeliveryInfo(null);
      return;
    }
    const leadingVal = parseInt(numbersOnly[0]);
    // Map cep regions PA/Belém values
    const daysInTransit = leadingVal === 6 ? 2 : leadingVal <= 4 ? 4 : leadingVal <= 8 ? 6 : 9;

    const limitObj = new Date();
    limitObj.setDate(limitObj.getDate() + daysInTransit);

    const formatted = new Intl.DateTimeFormat("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric"
    }).format(limitObj);

    setDeliveryInfo({
      dias: daysInTransit,
      dataEstimativa: formatted
    });
  };

  // ViaCEP integration
  const fetchAddressByCep = async () => {
    const rawDigits = address.cep.replace(/\D/g, "");
    if (rawDigits.length !== 8) {
      setToast({ message: "Por favor, digite um CEP válido de 8 números.", type: "warning" });
      return;
    }
    setCepLoading(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${rawDigits}/json/`);
      const body = await response.json();
      if (body.erro) {
        setToast({ message: "Este CEP de entrega não foi encontrado nos servidores dos Correios.", type: "warning" });
      } else {
        setAddress(prev => ({
          ...prev,
          rua: body.logradouro || "",
          bairro: body.bairro || "",
          cidade: body.localidade || "",
          uf: body.uf || ""
        }));
        setToast({ message: "Endereço preenchido com sucesso pelo ViaCEP! 🛰️", type: "success" });
      }
    } catch {
      setToast({ message: "Serviço de correios temporariamente indisponível.", type: "warning" });
    } finally {
      setCepLoading(false);
    }
  };

  const saveDeliveryAddress = () => {
    if (!address.cep || !address.rua || !address.numero) {
      setToast({ message: "Preencha obrigatoriamente os campos de CEP, Logradouro e Número residencial.", type: "warning" });
      return;
    }
    setAddressModalOpen(false);
    setToast({ message: "Endereço de faturamento e frete salvo com sucesso! 🗺️", type: "success" });
  };

  // Cart operations
  const handleAddToCart = (item: CartItem) => {
    setCart(prev => {
      const alreadyPresent = prev.some(c => c.id === item.id);
      if (alreadyPresent) {
        setToast({ message: "Este produto já está adicionado ao carrinho com esses serviços adicionais.", type: "info" });
        return prev;
      }
      setToast({ message: `✓ Adicionado: ${item.nome} ao seu carrinho de compras!`, type: "success" });
      return [...prev, item];
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(c => c.id !== id));
    setToast({ message: "Produto removido.", type: "info" });
  };

  const triggerCouponValidation = () => {
    const parsed = couponCode.trim().toUpperCase();
    if (parsed === "LOPES10") {
      setAppliedDiscountPercent(10);
      setCouponFeedback("Desconto fantástico de 10% ativo!");
      setToast({ message: "Cupom LOPES10 ativado! 🏷️", type: "success" });
    } else if (parsed === "LOPES20") {
      setAppliedDiscountPercent(20);
      setCouponFeedback("Super Desconto de 20% ativo para marcenaria e pré-moldados!");
      setToast({ message: "Cupom LOPES20 ativado! 🏷️", type: "success" });
    } else {
      setToast({ message: "Código de cupom inválido. Tente LOPES10 ou LOPES20", type: "warning" });
    }
  };

  // Math totals calculation
  const subtotalCart = cart.reduce((acc, current) => acc + current.precoTotalItem, 0);
  const discountVal = subtotalCart * (appliedDiscountPercent / 105); // slightly adjusted visually or standard ratio
  const realDiscountVal = subtotalCart * (appliedDiscountPercent / 100);
  const totalCart = subtotalCart - realDiscountVal;

  // Checkout workflow
  const openPurchaseFunnel = () => {
    if (cart.length === 0) {
      setToast({ message: "Seu carrinho precisa conter ao menos 1 item para prosseguir para o faturamento.", type: "warning" });
      return;
    }
    if (!address.cep || !address.rua || !address.numero) {
      setToast({ message: "Antes de prosseguir, informe seu endereço de faturamento e entrega.", type: "warning" });
      setAddressModalOpen(true);
      return;
    }
    setCheckoutStep("buyer");
    setCheckoutOpen(true);
  };

  // Simulated triggers
  const handleFinalPaymentSubmit = () => {
    if (!buyerName.trim() || !buyerEmail.trim()) {
      setToast({ message: "Insira seu nome de identificação civil completo e email para contato faturamento.", type: "warning" });
      return;
    }
    if (paymentMethod === "cartao") {
      if (cardNumber.replace(/\s/g, "").length < 16) {
        setToast({ message: "Preencha um número de cartão de crédito de 16 dígitos válido.", type: "warning" });
        return;
      }
      if (!cardHolder.trim()) {
        setToast({ message: "Informe o nome impresso exato do portador do cartão.", type: "warning" });
        return;
      }
      if (!cardExpiry || !cardCvv) {
        setToast({ message: "Informe a validade MM/AA e o código de segurança de 3 dígitos do cartão.", type: "warning" });
        return;
      }
    }

    if (paymentMethod === "dinheiro") {
      const trocoNum = parseFloat(cashAmountSpecified);
      if (cashAmountSpecified && trocoNum < totalCart) {
        setToast({ message: `O valor especificado para troco (R$ ${trocoNum.toFixed(2)}) é menor do que o total da compra (R$ ${totalCart.toFixed(2)}).`, type: "warning" });
        return;
      }
    }

    // Step 3 animation triggers: Simulating authentication process
    setCheckoutStep("simulating");
    setPixStatusStep(1);

    if (paymentMethod === "pix") {
      // Step interval animation simulating banks receiving Pix API events
      setTimeout(() => setPixStatusStep(2), 2000);
      setTimeout(() => setPixStatusStep(3), 4000);
      setTimeout(() => {
        setCheckoutStep("success");
        setCart([]);
      }, 5500);
    } else {
      setTimeout(() => {
        setCheckoutStep("success");
        setCart([]);
      }, 2500);
    }
  };

  // Clean filters computation
  const finalFilteredProducts = products.filter((p) => {
    const matchesKeyword = p.nome.toLowerCase().includes(searchTerm.toLowerCase()) || p.descricao.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "todos" || p.categoria === selectedCategory;
    return matchesKeyword && matchesCategory;
  });

  // Star review submit
  const submitRatingRecord = (prodId: number, score: number) => {
    setRatings(prev => ({ ...prev, [prodId]: score }));
    setToast({ message: `Obrigado! Sua avaliação de ${score} estrelas para este produto foi registrada.`, type: "success" });
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      themeMode === "dark" ? "dark bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"
    }`}>
      
      {/* Toast Notifier layout */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            onClick={() => setToast(null)}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-100 px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-2.5 cursor-pointer max-w-sm text-center text-xs font-black tracking-wide border whitespace-nowrap ${
              toast.type === "success"
                ? "bg-slate-900 text-emerald-400 border-emerald-500/20 dark:bg-slate-900"
                : toast.type === "warning"
                ? "bg-slate-900 text-amber-500 border-amber-500/20"
                : "bg-slate-900 text-indigo-400 border-indigo-500/20"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-current animate-ping"></span>
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP NOTIFICATION BANNER */}
      <div className="bg-amber-900 text-amber-100 text-[11px] font-black tracking-wider py-2 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
          <div className="flex items-center gap-2 justify-center">
            <span className="bg-amber-100 text-amber-950 text-[9px] font-black px-2 py-0.5 rounded-md">OFERTA DO DIA</span>
            <span>Utilize cupons de boas-vindas <b>LOPES10</b> ou <b>LOPES20</b> na fita do carrinho!</span>
          </div>
          <p className="font-mono bg-[#482b13] px-2.5 py-0.5 rounded border border-amber-700/60 text-amber-200">
            Tempo Restante: {String(countdown.hours).padStart(2,'0')}h : {String(countdown.minutes).padStart(2,'0')}m : {String(countdown.seconds).padStart(2,'0')}s
          </p>
        </div>
      </div>

      {/* COMPANHIA NAV HEADER */}
      <header className={`sticky top-0 z-40 transition-colors border-b shadow-sm ${
        themeMode === "dark" 
          ? "bg-slate-900 border-slate-800 text-slate-100" 
          : "bg-white border-slate-200 text-slate-900"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo center alignment */}
          <div className="flex items-center gap-3">
            <LopesLogo size="sm" className="scale-90" />
          </div>

          {/* Core Interactive Delivery location & Cart triggers */}
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            
            {/* Dynamic CEP destination box */}
            <button
              onClick={() => setAddressModalOpen(true)}
              className={`px-4.5 py-2.5 rounded-2xl text-xs font-extrabold flex items-center gap-2 border transition ${
                themeMode === "dark" 
                  ? "bg-slate-950 hover:bg-slate-800 border-slate-800 text-amber-400" 
                  : "bg-amber-100 hover:bg-amber-200 border-amber-200"
              }`}
            >
              <MapPin className="w-4 h-4 shrink-0 text-amber-605" />
              <span>
                {address.rua && address.cidade 
                  ? `${address.rua}, ${address.numero} (${address.cidade})`
                  : "Não definido - Definir local de entrega"
                }
              </span>
            </button>

            {/* Shopping Cart button trigger */}
            <button
              onClick={() => {
                setCartOpen(true);
                recalculateDeliveryPrediction();
              }}
              className="bg-amber-900 hover:bg-amber-950 text-white relative w-11 h-11 rounded-2xl flex items-center justify-center transition shadow-lg shadow-amber-950/20 active:scale-95 cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-600 text-white text-[10px] font-black w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                  {cart.length}
                </span>
              )}
            </button>

            {/* Color mode control */}
            <button
              onClick={toggleTheme}
              className={`w-11 h-11 rounded-2xl flex items-center justify-center transition border ${
                themeMode === "dark"
                  ? "bg-slate-800 border-slate-705 text-amber-400 hover:bg-slate-700"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
              title="Trocar tema"
            >
              {themeMode === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

          </div>

        </div>
      </header>

      {/* PORTAL BODY CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        
        {/* BIG HERO PORTAL - HIGHEST CONTRAST ACCENT COLOR */}
        <div className="relative rounded-3xl overflow-hidden bg-slate-950 text-white p-8 md:p-12 shadow-2xl border border-slate-800">
          <div className="relative z-10 max-w-3xl space-y-5">
            <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest inline-block w-max">
              Qualidade e Solidez
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
              Sua Obra e Seu Lar em boas mãos. <span className="text-amber-400">Do alicerce ao acabamento.</span>
            </h1>
            <p className="text-sm md:text-base font-medium text-slate-350 leading-relaxed max-w-xl">
              Faturamos sob medida armários e móveis planejados de alto padrão em madeira de lei e MDF finos, além de lajes treliçadas completas e estruturas de concreto pré-moldado de alta resistência térmica para residências.
            </p>
            
            <div className="pt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-slate-300">
              <span className="flex items-center gap-1.5">✓ MDF Naval impermeabilizado com fitas PUR</span>
              <span className="flex items-center gap-1.5">✓ Mão de obra própria qualificada</span>
              <span className="flex items-center gap-1.5">✓ Lajes treliçadas com EPS estruturado</span>
            </div>
          </div>
          
          <div className="absolute top-1/2 -translate-y-1/2 right-12 opacity-15 hidden xl:block pointer-events-none">
            <LopesLogo size="lg" className="scale-125" />
          </div>
        </div>

        {/* PRODUCTS DIRECT FILTERS PANEL */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-5">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            <div className="space-y-1">
              <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                📂 Catálogo Lopes de Estruturas & Marcenaria
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">
                Escolha abaixo para ver os itens em estoque. Clique nas estrelas para nos dar sua avaliação do produto!
              </p>
            </div>

            {/* Keyword Search Input */}
            <div className="relative max-w-md w-full md:w-80">
              <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar Mesa, Muro, Laje, Painel..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 text-xs font-extrabold pl-10 pr-4 py-2.5 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500/30 text-slate-990 dark:text-white"
              />
            </div>

          </div>

          {/* Categories Tab selectors */}
          <div className="flex flex-wrap gap-2.5 border-t border-slate-100 dark:border-slate-800/60 pt-4">
            {(["todos", "moveis", "construcao"] as const).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition ${
                  selectedCategory === category
                    ? "bg-slate-900 dark:bg-amber-950 text-white border border-transparent shadow"
                    : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-350 hover:bg-slate-200 dark:hover:bg-slate-700 border border-transparent"
                }`}
              >
                {category === "todos" ? "💼 Todos os Materiais" : category === "moveis" ? "🪚 Marcenaria & Móveis Planejados" : "🏗️ Pré-Moldados e Estrutura"}
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCTS DIRECT GRID DISPLAY */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {finalFilteredProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              userRating={ratings[p.id] || p.rating}
              onRate={(newScore) => submitRatingRecord(p.id, newScore)}
              onAdd={(serviceSelected) => {
                let servicesVal = 0;
                let serviceName: "montagem" | "desmontagem" | null = null;
                if (serviceSelected === "montagem") {
                  servicesVal = p.categoria === "moveis" ? 89.90 : 149.90;
                  serviceName = "montagem";
                } else if (serviceSelected === "desmontagem") {
                  servicesVal = p.categoria === "moveis" ? 59.90 : 99.90;
                  serviceName = "desmontagem";
                }
                const cItem: CartItem = {
                  id: `${p.id}-${serviceName || "padrao"}`,
                  produtoId: p.id,
                  nome: p.nome,
                  precoBase: p.precoBase,
                  servicoAdicionado: serviceName,
                  servicoPreco: servicesVal,
                  precoTotalItem: p.precoBase + servicesVal,
                  icone: p.icone
                };
                handleAddToCart(cItem);
              }}
            />
          ))}
        </div>

        {/* EMPTY SEARCH PLACEHOLDER */}
        {finalFilteredProducts.length === 0 && (
          <div className="p-16 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3">
            <AlertCircle className="w-10 h-10 mx-auto text-amber-500 animate-bounce" />
            <h4 className="text-base font-black text-slate-905 dark:text-slate-100">Não localizamos nenhum material para o critério digitado.</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Tente buscar por termos mais genéricos como "mesa", "laje" ou redefina o filtro de categorias.</p>
          </div>
        )}

      </main>

      {/* ============================================== */}
      {/* ================= SIDEBAR CART CONTAINER ===== */}
      {/* ============================================== */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            {/* Dark glass backdrop layout */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            {/* Sidebar main body */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-850 h-full flex flex-col justify-between shadow-2xl z-20"
            >
              {/* Sidebar top heading area */}
              <div className="p-5 border-b border-slate-150 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-amber-900 text-white rounded-xl">
                    <ShoppingBag className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 dark:text-white text-base">Seu Carrinho Lopes</h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">{cart.length} itens inclusos</p>
                  </div>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-1 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-full text-xs font-black uppercase tracking-wide transition cursor-pointer"
                >
                  Fechar ✕
                </button>
              </div>

              {/* Delivery destination overview in cart */}
              <div className="bg-amber-500/5 dark:bg-slate-950/40 p-4 border-b border-slate-100 dark:border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs font-black">
                  <span className="text-slate-800 dark:text-slate-300 uppercase tracking-widest text-[9px] flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-amber-700" /> Destino logístico
                  </span>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      setAddressModalOpen(true);
                    }}
                    className="text-amber-700 hover:underline dark:text-amber-400"
                  >
                    Trocar endereço
                  </button>
                </div>
                {address.cep ? (
                  <p className="text-xs font-bold leading-normal text-slate-800 dark:text-slate-150">
                    CEP {address.cep} | {address.rua}, {address.numero} - {address.cidade}/{address.uf}
                  </p>
                ) : (
                  <p className="text-xs font-black text-rose-500 leading-normal">
                    ⚠️ Sem endereço configurado! Digite seu CEP para calcular a entrega.
                  </p>
                )}

                {deliveryInfo && (
                  <div className="p-2.5 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200/50 dark:border-slate-800 text-[10px] space-y-0.5">
                    <span className="text-slate-400 font-extrabold uppercase block tracking-wider">Prazo Calculado Correios</span>
                    <p className="text-slate-800 dark:text-slate-200 font-bold">
                      Aprox. <b>{deliveryInfo.dias} dias úteis</b> (chegada até <span className="text-indigo-600 dark:text-indigo-400 uppercase font-extrabold">{deliveryInfo.dataEstimativa}</span>).
                    </p>
                  </div>
                )}
              </div>

              {/* Items scroll list */}
              <div className="flex-1 overflow-y-auto p-5 divide-y divide-slate-100 dark:divide-slate-800/70">
                {cart.map((c) => (
                  <div key={c.id} className="py-4.5 flex gap-3.5 items-start justify-between">
                    <div className="space-y-1">
                      <span className="text-[9px] font-black uppercase bg-slate-100 dark:bg-slate-950 text-slate-500 dark:text-slate-450 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-850">
                        {c.id.includes("montagem") ? "⚙️ Com Serviço" : "📦 Padrão"}
                      </span>
                      <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 leading-tight">
                        {c.nome}
                      </h4>
                      {c.servicoAdicionado && (
                        <p className="text-[10px] font-black text-amber-700 dark:text-amber-400 uppercase">
                          + {c.servicoAdicionado === "montagem" ? "Planejamento estrutural/Montagem" : "Aparelhamento/Desmontagem"} (+R$ {c.servicoPreco.toFixed(2)})
                        </p>
                      )}
                      
                      <div className="text-xs font-black text-slate-950 dark:text-amber-400 pt-1 font-mono">
                        Subtotal: R$ {c.precoTotalItem.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemoveFromCart(c.id)}
                      className="p-1 px-2.5 text-xs font-black bg-rose-50 dark:bg-rose-950/20 text-rose-600 hover:bg-rose-100 rounded-full transition hover:scale-105"
                      title="Deletar item"
                    >
                      Remover
                    </button>
                  </div>
                ))}

                {cart.length === 0 && (
                  <div className="p-12 text-center text-slate-400 space-y-3">
                    <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                    <h5 className="font-black text-slate-800 dark:text-slate-100 text-sm">Nenhum item adicionado de momento.</h5>
                    <p className="text-xs text-slate-500">As melhores lajes estruturadas e móveis planejados estão na Lopes!</p>
                  </div>
                )}
              </div>

              {/* Coupon input code */}
              <div className="p-5 border-t border-slate-150 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-900 bg-opacity-40">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">🏷️ Cupom Promocional</span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ex: LOPES10 ou LOPES20"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 px-4.5 py-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 text-slate-900 dark:text-white"
                  />
                  <button
                    onClick={triggerCouponValidation}
                    className="bg-slate-950 dark:bg-slate-800 text-white font-black text-xs px-5 rounded-xl hover:bg-slate-850 cursor-pointer transition active:scale-95"
                  >
                    Validar
                  </button>
                </div>
                {couponFeedback && (
                  <p className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 mt-2 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> {couponFeedback}
                  </p>
                )}
              </div>

              {/* Pricing breakdown & checkout button */}
              <div className="p-5 border-t border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                <div className="space-y-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <div className="flex justify-between">
                    <span>Soma parcial</span>
                    <span className="font-mono text-slate-900 dark:text-white">R$ {subtotalCart.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
                  </div>
                  {realDiscountVal > 0 && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                      <span>Desconto ativo ({appliedDiscountPercent}%)</span>
                      <span className="font-mono">- R$ {realDiscountVal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-900 dark:text-white text-base font-black pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-sm">Total final para pagar</span>
                    <span className="text-xl text-amber-950 dark:text-amber-400 font-mono font-black">
                      R$ {totalCart.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <button
                    onClick={() => setCartOpen(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-705 text-slate-800 dark:text-slate-200 font-extrabold text-xs py-3 rounded-2xl transition"
                  >
                    Voltar para Loja
                  </button>
                  <button
                    onClick={openPurchaseFunnel}
                    disabled={cart.length === 0}
                    className="flex-1 bg-slate-950 hover:bg-black dark:bg-amber-950 dark:hover:bg-amber-900 text-white font-black text-xs py-3 rounded-2xl transition shadow-lg disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    Ir para Pagamento <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================= */}
      {/* ================= VIA CEP ADDRESS MODAL CONTAINER ===== */}
      {/* ======================================================= */}
      <AnimatePresence>
        {addressModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAddressModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-150 dark:border-slate-800 z-10 space-y-4"
            >
              <button
                onClick={() => setAddressModalOpen(false)}
                className="absolute right-5 top-5 p-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-300 rounded-full transition cursor-pointer"
              >
                ✕
              </button>

              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <MapPin className="text-amber-800" /> Endereço de Destino Lopes
                </h3>
                <p className="text-xs text-slate-500 font-bold leading-relaxed">
                  Informe o seu CEP e deixe que os servidores preencham o nome da rua, bacia de logística de Belém/Castanhal e a estimativa dinâmica.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                
                {/* Lookup rows with ViaCEP button */}
                <div className="flex items-end gap-2.5">
                  <div className="flex-grow">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">CEP de Entrega (Somente números)</label>
                    <input
                      type="text"
                      maxLength={9}
                      placeholder="Ex: 66055-000"
                      value={address.cep}
                      onChange={(e) => setAddress({ ...address, cep: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-extrabold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white"
                    />
                  </div>
                  <button
                    onClick={fetchAddressByCep}
                    className="bg-slate-950 dark:bg-slate-800 hover:bg-slate-850 text-white font-black text-xs px-4 py-3 rounded-xl transition cursor-pointer"
                  >
                    {cepLoading ? "Buscando..." : "Localizar CEP"}
                  </button>
                </div>

                {/* Form fields */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Rua / Avenida</label>
                  <input
                    type="text"
                    placeholder="Ex: Avenida Pedro Álvares Cabral..."
                    value={address.rua}
                    onChange={(e) => setAddress({ ...address, rua: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Número</label>
                    <input
                      type="text"
                      placeholder="Ex: 2400"
                      value={address.numero}
                      onChange={(e) => setAddress({ ...address, numero: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Bairro</label>
                    <input
                      type="text"
                      placeholder="Ex: Parque Verde..."
                      value={address.bairro}
                      onChange={(e) => setAddress({ ...address, bairro: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Cidade</label>
                    <input
                      type="text"
                      placeholder="Ex: Castanhal"
                      value={address.cidade}
                      onChange={(e) => setAddress({ ...address, cidade: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="col-span-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Estado (UF)</label>
                    <input
                      type="text"
                      maxLength={2}
                      placeholder="PA"
                      value={address.uf}
                      onChange={(e) => setAddress({ ...address, uf: e.target.value.toUpperCase() })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                {deliveryInfo && (
                  <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-xs space-y-1">
                    <span className="font-extrabold text-indigo-900 dark:text-indigo-400 block uppercase tracking-wide">Prazo de transporte estimado</span>
                    <p className="text-slate-600 dark:text-slate-300 font-semibold">
                      Teremos o material despachado e entregue em até <b>{deliveryInfo.dias} dias úteis</b> após o faturamento bem-sucedido. Chegada prevista para o dia {deliveryInfo.dataEstimativa}.
                    </p>
                  </div>
                )}

                <div className="pt-4 flex gap-3">
                  <button
                    onClick={() => setAddressModalOpen(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2.5 rounded-xl transition"
                  >
                    Descartar
                  </button>
                  <button
                    onClick={saveDeliveryAddress}
                    className="flex-1 bg-slate-950 hover:bg-black dark:bg-amber-950 dark:hover:bg-amber-900 text-white font-black text-xs py-2.5 rounded-xl transition cursor-pointer"
                  >
                    Salvar e Aplicar
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* ================= CHECKOUT MASTER WORKFLOW DIALOG ====== */}
      {/* ======================================================== */}
      <AnimatePresence>
        {checkoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => {
                if (checkoutStep !== "simulating") setCheckoutOpen(false);
              }}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-150 dark:border-slate-800 z-10 flex flex-col max-h-[90vh]"
            >
              
              {/* Stepper tracking header */}
              <div className="p-5 border-b border-slate-150 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950 bg-opacity-70">
                <div>
                  <h3 className="font-black text-slate-900 dark:text-white text-base">Faturar Pedido Lopes</h3>
                  <p className="text-[10px] font-bold text-slate-550 uppercase tracking-widest leading-none mt-1">
                    {checkoutStep === "buyer" 
                      ? "Passo 1: Identificação Civil" 
                      : checkoutStep === "payment" 
                      ? "Passo 2: Opção de Faturamento" 
                      : checkoutStep === "simulating" 
                      ? "Verificando Transação" 
                      : "Passo Final: Concluído"
                    }
                  </p>
                </div>
                {checkoutStep !== "simulating" && checkoutStep !== "success" && (
                  <button
                    onClick={() => setCheckoutOpen(false)}
                    className="p-1 px-3 bg-red-50 hover:bg-red-100 text-red-650 rounded-full text-xs font-black uppercase transition cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
              </div>

              <div className="p-6 overflow-y-auto space-y-5 flex-1">
                
                {/* STEP 1: BUYER DETAILS */}
                {checkoutStep === "buyer" && (
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 30 }}
                    className="space-y-4"
                  >
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">Por favor, preencha os dados do responsável:</h4>
                      <p className="text-xs text-slate-500 font-bold">Emitiremos a nota de garantia de marcenaria de madeira de lei ou de fôrmas pré-moldadas do concreto.</p>
                    </div>

                    <div className="space-y-3.5 pt-2">
                      <div>
                        <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Nome Civil Completo</label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: Carlos Henrique Silva Santos"
                          value={buyerName}
                          onChange={(e) => setBuyerName(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Endereço de Correio Eletrônico (E-mail)</label>
                        <input
                          type="email"
                          required
                          placeholder="Ex: carlos.silva@yahoo.com.br"
                          value={buyerEmail}
                          onChange={(e) => setBuyerEmail(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>

                    {/* Simple summary box */}
                    <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl space-y-1">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Total estimado para faturar:</span>
                      <p className="text-xl font-mono font-black text-amber-950 dark:text-amber-400">
                        R$ {totalCart.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </p>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        onClick={() => {
                          if (!buyerName.trim() || !buyerEmail.trim()) {
                            setToast({ message: "Inicie preenchendo obrigatoriamente todos os campos acima.", type: "warning" });
                            return;
                          }
                          setCheckoutStep("payment");
                        }}
                        className="bg-slate-950 dark:bg-amber-950 text-white font-black text-xs px-6 py-3 rounded-2xl hover:bg-black transition flex items-center gap-1.5 cursor-pointer"
                      >
                        Avançar para Pagamento <ChevronRight className="w-4.5 h-4.5" />
                      </button>
                    </div>

                  </motion.div>
                )}

                {/* STEP 2: PAYMENT METHODS (IMPROVED AND FULLY ANIMATED) */}
                {checkoutStep === "payment" && (
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">Opções de Faturamento & Pagamento:</h4>
                      <p className="text-xs text-slate-500 font-bold">Configure o método pretendido. Todos os dados são processados localmente.</p>
                    </div>

                    {/* Choice selectors */}
                    <div className="grid grid-cols-3 gap-2.5">
                      <button
                        onClick={() => setPaymentMethod("pix")}
                        className={`p-3.5 rounded-2xl flex flex-col items-center justify-center gap-1.5 border transition cursor-pointer text-xs font-black uppercase ${
                          paymentMethod === "pix"
                            ? "bg-emerald-500/10 border-emerald-500 text-emerald-650 dark:bg-emerald-950/40 dark:text-emerald-400"
                            : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-100 dark:border-slate-800"
                        }`}
                      >
                        <QrCode className="w-5 h-5" />
                        <span>PIX</span>
                      </button>

                      <button
                        onClick={() => setPaymentMethod("cartao")}
                        className={`p-3.5 rounded-2xl flex flex-col items-center justify-center gap-1.5 border transition cursor-pointer text-xs font-black uppercase ${
                          paymentMethod === "cartao"
                            ? "bg-indigo-500/10 border-indigo-500 text-indigo-650 dark:bg-indigo-950/40 dark:text-indigo-400"
                            : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-100 dark:border-slate-800"
                        }`}
                      >
                        <CreditCard className="w-5 h-5" />
                        <span>Cartão</span>
                      </button>

                      <button
                        onClick={() => setPaymentMethod("dinheiro")}
                        className={`p-3.5 rounded-2xl flex flex-col items-center justify-center gap-1.5 border transition cursor-pointer text-xs font-black uppercase ${
                          paymentMethod === "dinheiro"
                            ? "bg-amber-500/10 border-amber-500 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400"
                            : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-100 dark:border-slate-800"
                        }`}
                      >
                        <Coins className="w-5 h-5" />
                        <span>Dinheiro</span>
                      </button>
                    </div>

                    {/* METHOD DETAIL DETAILS AREA */}
                    <div className="pt-3">
                      
                      {/* PIX DETAILS */}
                      {paymentMethod === "pix" && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-emerald-500/5 border border-emerald-505/20 dark:border-emerald-500/10 p-5 rounded-2xl space-y-3"
                        >
                          <div className="flex gap-4 items-center">
                            <div className="p-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-205">
                              {/* Virtual High Contrast QR Code */}
                              <svg className="w-20 h-20 text-slate-900 dark:text-white" viewBox="0 0 100 100">
                                <rect width="100" height="100" fill="currentColor" opacity="0.05" />
                                <rect x="5" y="5" width="25" height="25" fill="currentColor" />
                                <rect x="10" y="10" width="15" height="15" fill="white" />
                                <rect x="13" y="13" width="9" height="9" fill="currentColor" />
                                
                                <rect x="70" y="5" width="25" height="25" fill="currentColor" />
                                <rect x="75" y="10" width="15" height="15" fill="white" />
                                <rect x="78" y="13" width="9" height="9" fill="currentColor" />

                                <rect x="5" y="70" width="25" height="25" fill="currentColor" />
                                <rect x="10" y="75" width="15" height="15" fill="white" />
                                <rect x="13" y="78" width="9" height="9" fill="currentColor" />

                                <rect x="40" y="40" width="20" height="20" fill="currentColor" />
                                <rect x="44" y="44" width="12" height="12" fill="white" />
                                
                                <rect x="45" y="5" width="15" height="8" fill="currentColor" />
                                <rect x="70" y="45" width="12" height="15" fill="currentColor" />
                                <rect x="45" y="75" width="20" height="10" fill="currentColor" />
                              </svg>
                            </div>
                            <div className="space-y-1">
                              <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">Pagamento instantâneo por PIX</span>
                              <h5 className="font-extrabold text-xs text-slate-805 dark:text-slate-100">Escaneie o QR Code ou copie a chave aleatória abaixo:</h5>
                              <p className="text-[10px] text-slate-500 font-bold bg-white dark:bg-slate-950 p-1.5 rounded border border-slate-200 select-all font-mono">
                                lopez@construcoes.pix
                              </p>
                            </div>
                          </div>
                          
                          <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                            Ao prosseguir, você simulará o recebimento do PIX pelo nosso banco. O sistema analisará a fatura automaticamente!
                          </div>
                        </motion.div>
                      )}

                      {/* INTEREST CARD INTERACTIVE FLIPPING BLOCK */}
                      {paymentMethod === "cartao" && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-4"
                        >
                          {/* Perspective flipping container */}
                          <div className="h-44 relative perspective-1000 w-full max-w-[320px] mx-auto">
                            <motion.div
                              animate={{ rotateY: isCardBack ? 180 : 0 }}
                              transition={{ duration: 0.5, ease: "easeInOut" }}
                              className="w-full h-full preserve-3d absolute rounded-2xl shadow-xl border border-slate-800 text-white p-5 cursor-pointer flex flex-col justify-between"
                              style={{
                                background: "linear-gradient(135deg, #1e293b, #0f172a)"
                              }}
                            >
                              {/* FRONT OF CREDIT CARD */}
                              <div className="absolute inset-0 w-full h-full backface-hidden p-5 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                  <div className="h-8 w-11 bg-amber-500/20 rounded-md border border-amber-500/30"></div>
                                  <span className="text-xs font-black font-mono tracking-widest uppercase text-amber-400 bg-amber-900/40 px-2.5 py-0.5 rounded border border-amber-850">
                                    {cardBrand}
                                  </span>
                                </div>

                                <div className="font-mono text-center text-sm tracking-widest font-black bg-slate-950/40 py-1.5 rounded-lg border border-slate-800">
                                  {cardNumber || "**** **** **** ****"}
                                </div>

                                <div className="flex justify-between text-[10px] uppercase font-mono">
                                  <div>
                                    <span className="text-[8px] text-slate-500 block">Dono do Cartão</span>
                                    <span className="font-bold tracking-wider">{cardHolder || "NOME DO TITULAR"}</span>
                                  </div>
                                  <div className="text-right">
                                    <span className="text-[8px] text-slate-500 block">Validade</span>
                                    <span className="font-bold">{cardExpiry || "MM/AA"}</span>
                                  </div>
                                </div>
                              </div>

                              {/* BACK OF CREDIT CARD */}
                              <div className="absolute inset-0 w-full h-full rotate-y-180 backface-hidden p-5 flex flex-col justify-between">
                                <div className="h-7 bg-slate-950 -mx-5 mt-2"></div>
                                <div className="flex items-center justify-end gap-3 pt-2">
                                  <span className="text-[8px] font-bold text-slate-400 uppercase">Assinatura / CVV</span>
                                  <div className="bg-slate-350 text-slate-900 px-3 py-1 font-mono text-xs text-right font-black w-20 rounded">
                                    {cardCvv || "***"}
                                  </div>
                                </div>
                                <p className="text-[8px] text-slate-500 text-center uppercase tracking-wider font-bold">
                                  Lopes Móveis e Construção Ltda
                                </p>
                              </div>

                            </motion.div>
                          </div>

                          {/* Interactive Card Input Forms of Lopes Faturamento */}
                          <div className="grid grid-cols-2 gap-3 pt-2">
                            <div className="col-span-2">
                              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Número do Cartão de Crédito</label>
                              <input
                                type="text"
                                maxLength={19}
                                placeholder="1234 5678 1234 5678"
                                value={cardNumber}
                                onFocus={() => setIsCardBack(false)}
                                onChange={(e) => {
                                  // Auto-format format with intervals of 4
                                  const text = e.target.value.replace(/\D/g, "");
                                  const chunks = text.match(/.{1,4}/g);
                                  setCardNumber(chunks ? chunks.join(" ") : text);
                                }}
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white"
                              />
                            </div>

                            <div className="col-span-2">
                              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Nome Impresso no Cartão</label>
                              <input
                                type="text"
                                placeholder="NOME CIVIL COMPLETO"
                                value={cardHolder}
                                onFocus={() => setIsCardBack(false)}
                                onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white"
                              />
                            </div>

                            <div>
                              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Validade (MM/AA)</label>
                              <input
                                type="text"
                                maxLength={5}
                                placeholder="09/31"
                                value={cardExpiry}
                                onFocus={() => setIsCardBack(false)}
                                onChange={(e) => {
                                  let text = e.target.value.replace(/\D/g, "");
                                  if (text.length > 2) {
                                    text = `${text.substring(0, 2)}/${text.substring(2, 4)}`;
                                  }
                                  setCardExpiry(text);
                                }}
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white text-center"
                              />
                            </div>

                            <div>
                              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Senha/CVV (3 dígitos)</label>
                              <input
                                type="password"
                                maxLength={3}
                                placeholder="***"
                                value={cardCvv}
                                onFocus={() => setIsCardBack(true)}
                                onBlur={() => setIsCardBack(false)}
                                onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white text-center"
                              />
                            </div>

                            <div className="col-span-2">
                              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Opções de Parcelas (Sem Juros)</label>
                              <select
                                value={cardInstallments}
                                onChange={(e) => setCardInstallments(e.target.value)}
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-extrabold px-4 py-2.5 rounded-xl text-slate-900 dark:text-white focus:outline-none"
                              >
                                <option value="1">1x parcelamento de R$ {totalCart.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} sem juros</option>
                                <option value="2">2x parcelamentos de R$ {(totalCart / 2).toLocaleString("pt-BR", { minimumFractionDigits: 2 })} sem juros</option>
                                <option value="3">3x parcelamentos de R$ {(totalCart / 3).toLocaleString("pt-BR", { minimumFractionDigits: 2 })} sem juros</option>
                                <option value="4">4x parcelamentos de R$ {(totalCart / 4).toLocaleString("pt-BR", { minimumFractionDigits: 2 })} sem juros</option>
                                <option value="5">5x parcelamentos de R$ {(totalCart / 5).toLocaleString("pt-BR", { minimumFractionDigits: 2 })} sem juros</option>
                                <option value="6">6x parcelamentos de R$ {(totalCart / 6).toLocaleString("pt-BR", { minimumFractionDigits: 2 })} sem juros</option>
                              </select>
                            </div>

                          </div>
                        </motion.div>
                      )}

                      {/* CASH & CHANGE CALCULATION DETAILS */}
                      {paymentMethod === "dinheiro" && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-amber-500/5 border border-amber-500/20 dark:border-amber-500/10 p-5 rounded-2xl space-y-3"
                        >
                          <div className="flex items-center gap-2">
                            <Coins className="text-amber-700 w-5 h-5 shrink-0" />
                            <span className="text-[10px] font-black text-amber-700 dark:text-amber-400 uppercase tracking-wider">Troco & espécie de pagamento na retirada/entrega</span>
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300 block">Precisa de troco para quanto em dinheiro real? (Opcional)</label>
                            <div className="relative">
                              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">R$</span>
                              <input
                                type="number"
                                placeholder="Deixe em branco se tiver valor exato"
                                value={cashAmountSpecified}
                                onChange={(e) => setCashAmountSpecified(e.target.value)}
                                className="w-full bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-800 text-xs font-extrabold pl-9 pr-4 py-2.5 rounded-xl text-slate-900 dark:text-white"
                              />
                            </div>
                            
                            {cashAmountSpecified && parseFloat(cashAmountSpecified) > totalCart && (
                              <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-xs space-y-0.5">
                                <span className="text-[10px] text-emerald-600 font-black uppercase tracking-wider block">Troco calculado automaticamente</span>
                                <p className="font-bold text-slate-800 dark:text-slate-200">
                                  Levar troco de <span className="text-emerald-600 font-mono font-black text-sm">R$ {(parseFloat(cashAmountSpecified) - totalCart).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
                                </p>
                              </div>
                            )}

                            {cashAmountSpecified && parseFloat(cashAmountSpecified) < totalCart && (
                              <p className="text-[11px] text-rose-500 font-bold">
                                ⚠ Erro: O valor pago especificado para troco deve ultrapassar o total da compra (R$ {totalCart.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}).
                              </p>
                            )}

                          </div>
                          
                          <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            A entrega das estruturas ou do móvel será faturada agora e o recebimento de espécie de cédulas será validado na entrega pela nossa equipe.
                          </p>
                        </motion.div>
                      )}

                    </div>

                    <div className="pt-4 flex justify-between gap-3">
                      <button
                        onClick={() => setCheckoutStep("buyer")}
                        className="border dark:border-slate-800 bg-slate-50 hover:bg-slate-100 text-slate-705 dark:bg-slate-950 font-bold text-xs px-5 py-3 rounded-2xl transition"
                      >
                        Retornar ao Passo 1
                      </button>
                      <button
                        onClick={handleFinalPaymentSubmit}
                        className="bg-slate-950 dark:bg-amber-950 text-white font-black text-xs px-6 py-3 rounded-2xl hover:bg-black transition flex items-center gap-1.5 cursor-pointer shadow-lg active:scale-95"
                      >
                        <Check className="w-4 h-4 text-emerald-400" /> Confirmar Pagamento do Pedido
                      </button>
                    </div>

                  </motion.div>
                )}

                {/* STEP 3: SIMULATING VERIFICATION GATEWAY (PIX TICKING OR BANCO APPROVAL) */}
                {checkoutStep === "simulating" && (
                  <div className="py-12 flex flex-col items-center text-center space-y-6">
                    
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full border-4 border-amber-900 border-t-transparent animate-spin"></div>
                      <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 font-black text-[9px] text-amber-950 font-mono">GATEWAY</span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-extrabold text-slate-900 dark:text-white text-base">Processando sua transação de faturamento...</h4>
                      <p className="text-xs text-slate-500 max-w-sm">
                        Nossos sistemas inteligentes estão consultando o roteador de pagamentos para registrar a garantia na Lopes.
                      </p>
                    </div>

                    {/* Pix specialized loading states */}
                    {paymentMethod === "pix" && (
                      <div className="w-full max-w-xs space-y-2.5 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-150">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-400">
                          <span>Status do Pix</span>
                          <span>Passo {pixStatusStep} de 3</span>
                        </div>
                        
                        <div className="space-y-1 text-xs text-left font-bold">
                          <div className={`flex items-center gap-2 ${pixStatusStep >= 1 ? "text-slate-800 dark:text-white" : "text-slate-300"}`}>
                            <span className="w-2 h-2 rounded-full bg-current"></span>
                            <span>1. Chave aleatória mapeada</span>
                          </div>
                          <div className={`flex items-center gap-2 ${pixStatusStep >= 2 ? "text-slate-800 dark:text-white" : "text-slate-300"}`}>
                            <span className="w-2 h-2 rounded-full bg-current"></span>
                            <span>2. Aguardando envio bancário...</span>
                          </div>
                          <div className={`flex items-center gap-2 ${pixStatusStep >= 3 ? "text-emerald-600 dark:text-emerald-400" : "text-slate-300"}`}>
                            <span className="w-2 h-2 rounded-full bg-current"></span>
                            <span>3. TED/Pix compensado!</span>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>
                )}

                {/* STEP 4: SUCCESS REINFORCED ANIMATED SLIDES */}
                {checkoutStep === "success" && (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="py-12 flex flex-col items-center text-center space-y-5"
                  >
                    
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.2, 1] }}
                      transition={{ duration: 0.5, times: [0, 0.7, 1] }}
                      className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-emerald-505/20"
                    >
                      <Check className="w-10 h-10 stroke-3" />
                    </motion.div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">Pagamento Aprovado!</span>
                      <h4 className="text-lg font-black text-slate-900 dark:text-white leading-tight">
                        Seu pedido de marcenaria/estrutura foi faturado com sucesso!
                      </h4>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                        Parabéns! Enviamos a confirmação da nota estrutural e montagem para <b>{buyerEmail}</b>. Nossa equipe entrará em contato para agendamento!
                      </p>
                    </div>

                    <div className="pt-2 w-full max-w-xs p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl text-xs space-y-1 text-slate-600">
                      <div className="flex justify-between font-bold">
                        <span>Fatura ID</span>
                        <span className="font-mono text-slate-900 dark:text-amber-400 font-black">LPS-{Math.floor(10000 + Math.random()*90000)}</span>
                      </div>
                      <div className="flex justify-between font-bold">
                        <span>Método</span>
                        <span className="uppercase text-slate-900 dark:text-white font-black">{paymentMethod}</span>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-400 font-extrabold animate-pulse uppercase">
                      Redirecionando sua tela para o painel em instantes...
                    </p>

                  </motion.div>
                )}

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
