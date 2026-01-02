// components/dash/InfoCard.jsx
import React from "react";
import { motion } from "framer-motion";

export const InfoCard = ({ title, children, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{
      y: -8,
      transition: { duration: 0.3, ease: "easeOut" },
    }}
    className={`group relative bg-white p-8 rounded-[2.5rem] border border-gray-100 transition-all duration-500 hover:shadow-[0_32px_64px_-16px_rgba(79,70,229,0.1)] ${className}`}
  >
    {/* Subtle Inner Glow on Hover */}
    <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-indigo-50/0 to-indigo-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

    {/* Content Wrapper */}
    <div className="relative z-10">
      {title && (
        <div className="flex items-center gap-3 mb-6">
          <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.25em] transition-colors group-hover:text-indigo-500">
            {title}
          </h3>
          <div className="h-px flex-1 bg-gray-50 group-hover:bg-indigo-50 transition-colors" />
        </div>
      )}

      <div className="text-gray-900">{children}</div>
    </div>

    {/* Accent Border Bottom - slides in on hover */}
    <motion.div
      initial={{ width: 0 }}
      whileHover={{ width: "40%" }}
      className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"
    />
  </motion.div>
);
