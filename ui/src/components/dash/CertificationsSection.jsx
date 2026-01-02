// components/dash/CertificationsSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ExternalLink } from "lucide-react";

export const CertificationsSection = ({ certifications }) => {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { staggerChildren: 0.05 },
        },
      }}
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      {certifications.map((cert, idx) => (
        <motion.div
          key={idx}
          variants={{
            hidden: { opacity: 0, y: 10 },
            show: { opacity: 1, y: 0 },
          }}
          whileHover={{
            y: -5,
            backgroundColor: "#ffffff",
            boxShadow:
              "0 20px 25px -5px rgba(79, 70, 229, 0.05), 0 8px 10px -6px rgba(79, 70, 229, 0.05)",
          }}
          className="group flex items-start gap-4 p-4 bg-gray-50/50 rounded-2xl border border-gray-100 transition-all duration-300 hover:border-indigo-200 cursor-default"
        >
          {/* Icon Container with subtle rotation on parent hover */}
          <div className="flex-shrink-0 p-3 bg-white rounded-xl shadow-sm text-indigo-600 group-hover:rotate-12 transition-transform duration-300">
            <ShieldCheck size={20} strokeWidth={2.5} />
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-black text-gray-800 leading-snug group-hover:text-indigo-600 transition-colors duration-300">
              {cert.name}
            </h4>

            <div className="flex items-center gap-2 mt-1">
              <p className="text-xs text-indigo-500 font-bold tracking-wide">
                {cert.issuer}
              </p>
              {cert.year && (
                <>
                  <span className="text-gray-300">•</span>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">
                    {cert.year}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Hidden arrow that slides in on hover */}
          <div className="opacity-0 group-hover:opacity-100 transition-opacity self-center">
            <ExternalLink size={14} className="text-indigo-300" />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
