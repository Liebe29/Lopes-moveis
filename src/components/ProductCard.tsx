import React, { useState } from "react";
import { motion } from "motion/react";
import { Star, Hammer, Wrench, Shield, CheckCircle2 } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  userRating: number;
  onRate: (score: number) => void;
  onAdd: (service: "montagem" | "desmontagem" | null) => void;
}

export default function ProductCard({ product, userRating, onRate, onAdd }: ProductCardProps) {
  const [selectedService, setSelectedService] = useState<"montagem" | "desmontagem" | null>(null);

  // Determine pricing of extra services dynamically
  const servicePrice =
    selectedService === "montagem"
      ? product.categoria === "moveis"
        ? 89.90
        : 149.90 // Construção: Reforço estrutural / lajeamento
      : selectedService === "desmontagem"
      ? product.categoria === "moveis"
        ? 59.90
        : 99.90 // Construção: Tratamento anti-umidade / escoramento
      : 0;

  const finalPrice = product.precoBase + servicePrice;

  const serviceLabels = {
    moveis: {
      montagem: "✨ Montagem especializada (+R$ 89,90)",
      desmontagem: "🪵 Desmontagem e descarte de móvel antigo (+R$ 59,90)",
    },
    construcao: {
      montagem: "🏗️ Reforço estrutural na fôrma (+R$ 149,90)",
      desmontagem: "📐 Preparação milimétrica de nivelamento (+R$ 99,90)",
    }
  };

  const getProductIcon = (iconName: string) => {
    switch (iconName) {
      case "Table":
        return "🪑";
      case "Tv":
        return "📺";
      case "Cupboard":
        return "🚪";
      case "Layers":
        return "🥞";
      case "Shield":
        return "🧱";
      case "Grid":
        return "🪵";
      default:
        return "🛠️";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-5 shadow-md hover:shadow-xl transition-shadow flex flex-col h-full overflow-hidden relative"
    >
      {/* Badges on corner */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        <span className={`text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full ${
          product.categoria === "moveis"
            ? "bg-amber-100 text-amber-950 dark:bg-amber-950/80 dark:text-amber-100 border border-amber-200/40"
            : "bg-blue-150 text-blue-900 dark:bg-blue-950/80 dark:text-blue-100 border border-blue-200/40"
        }`}>
          {product.categoria === "moveis" ? "🚪 Marcenaria" : "🏗️ Construção"}
        </span>
        {product.freteGratis && (
          <span className="text-[9px] font-black uppercase bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-md inline-block w-max">
            Frete Grátis
          </span>
        )}
      </div>

      {/* Visual illustration box with high-contrast icon */}
      <div className="h-44 w-full bg-slate-50 dark:bg-slate-900/50 rounded-2xl flex items-center justify-center text-6xl relative select-none mt-2">
        <span className="filter drop-shadow-md">{getProductIcon(product.icone)}</span>
      </div>

      {/* Product Information - Enhanced contrast and font readability */}
      <div className="mt-5 space-y-2 flex-grow flex flex-col justify-between">
        <div>
          {/* Rating stars with easy interaction */}
          <div className="flex items-center gap-1.5" aria-label="Avaliação do produto">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => onRate(star)}
                  className="focus:outline-none transition-transform active:scale-125 duration-100"
                >
                  <Star
                    className={`w-4_5 h-4_5 ${
                      star <= (userRating || product.rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-slate-300 dark:text-slate-600"
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900/40 px-2 py-0.5 rounded">
              {(userRating || product.rating).toFixed(1)}
            </span>
          </div>

          <h3 className="text-lg font-black tracking-tight text-slate-900 dark:text-white mt-1.5 leading-snug">
            {product.nome}
          </h3>

          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-2 leading-relaxed h-[68px] overflow-y-auto">
            {product.descricao}
          </p>
        </div>

        {/* Pricing tag - High bold readability */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 mt-2">
          <div className="flex items-baseline gap-1">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500">A partir de</span>
            <span className="text-2xl font-black text-amber-950 dark:text-amber-400 font-mono">
              R$ {finalPrice.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          {selectedService && (
            <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 block mt-0.5">
              ✓ Inclui serviço adicional (+R$ {servicePrice.toFixed(2)})
            </span>
          )}
        </div>

        {/* Service selector block */}
        <div className="space-y-1.5 py-2">
          <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider block">Serviços Disponíveis:</span>
          
          <div className="grid grid-cols-1 gap-1.5">
            <button
              onClick={() => setSelectedService(selectedService === "montagem" ? null : "montagem")}
              className={`text-left text-[11px] font-bold p-2 rounded-xl transition flex items-center justify-between border ${
                selectedService === "montagem"
                  ? "bg-slate-950 text-white border-transparent dark:bg-amber-950 dark:border-amber-700/50"
                  : "bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100"
              }`}
            >
              <span className="truncate">{serviceLabels[product.categoria].montagem}</span>
              {selectedService === "montagem" && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 ml-1.5" />}
            </button>

            <button
              onClick={() => setSelectedService(selectedService === "desmontagem" ? null : "desmontagem")}
              className={`text-left text-[11px] font-bold p-2 rounded-xl transition flex items-center justify-between border ${
                selectedService === "desmontagem"
                  ? "bg-slate-950 text-white border-transparent dark:bg-amber-950 dark:border-amber-700/50"
                  : "bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100"
              }`}
            >
              <span className="truncate">{serviceLabels[product.categoria].desmontagem}</span>
              {selectedService === "desmontagem" && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 ml-1.5" />}
            </button>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onAdd(selectedService)}
          className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-amber-950 dark:hover:bg-amber-900 text-white dark:text-amber-50 font-black text-xs py-3 rounded-2xl transition-all duration-200 active:scale-[0.98] mt-3 uppercase tracking-wider flex items-center justify-center gap-2"
        >
          {selectedService ? "🛒 Adicionar com Serviço" : "🛒 Adicionar ao Carrinho"}
        </button>
      </div>
    </motion.div>
  );
}
