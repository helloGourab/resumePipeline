// components/dash/ActionButton.jsx
import React from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const ActionButton = ({
  onClick,
  text,
  icon: Icon,
  variant = "accept",
  isLoading,
}) => {
  const variants = {
    accept: {
      base: "bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-green-200 hover:shadow-green-300",
      glow: "group-hover:bg-green-400/20",
    },
    reject: {
      base: "bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-red-200 hover:shadow-red-300",
      glow: "group-hover:bg-red-400/20",
    },
  };

  const style = variants[variant] || variants.accept;

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={isLoading}
      className={`group relative overflow-hidden flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-wider transition-all shadow-xl disabled:opacity-70 disabled:pointer-events-none ${style.base}`}
    >
      {/* Glossy Overlay Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Subtle Glow Pulse */}
      <div
        className={`absolute -inset-1 rounded-3xl blur-xl transition-all duration-300 opacity-0 group-hover:opacity-100 ${style.glow}`}
      />

      <div className="relative z-10 flex items-center gap-2">
        {isLoading ? (
          <Loader2 size={18} className="animate-spin" />
        ) : (
          Icon && (
            <motion.div
              initial={{ rotate: -10 }}
              whileHover={{ rotate: 0, scale: 1.1 }}
            >
              <Icon size={18} strokeWidth={3} />
            </motion.div>
          )
        )}
        <span>{isLoading ? "Processing..." : text}</span>
      </div>
    </motion.button>
  );
};

export default ActionButton;
