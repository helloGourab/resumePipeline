// components/dash/SkillsSection.jsx
import React from "react";
import { motion } from "framer-motion";

export const SkillsSection = ({ skills }) => {
  return (
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, index) => (
        <motion.div
          key={skill}
          initial={{ opacity: 0, scale: 0.5, y: 15 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.4,
            delay: index * 0.03, // Faster staggered entrance
            ease: [0.23, 1, 0.32, 1], // Custom cubic-bezier for "snappy" feel
          }}
          whileHover={{
            scale: 1.1,
            rotate: index % 2 === 0 ? 2 : -2, // Subtle random-ish rotation
            transition: { duration: 0.2 },
          }}
          whileTap={{ scale: 0.95 }}
          className="group relative cursor-default"
        >
          {/* Outer Glow Effect on Hover */}
          <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500 opacity-0 blur transition duration-300 group-hover:opacity-40" />

          <div className="relative flex items-center justify-center rounded-xl border border-indigo-100 bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-indigo-600 shadow-sm transition-all duration-300 group-hover:border-indigo-400 group-hover:text-indigo-700">
            {/* Dot Decoration */}
            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-indigo-200 transition-colors group-hover:bg-indigo-500" />

            {skill}
          </div>
        </motion.div>
      ))}
    </div>
  );
};
