// components/dash/TimelineSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, ExternalLink, Zap } from "lucide-react";

export const TimelineSection = ({ items, type = "project" }) => {
  return (
    <div className="relative space-y-8 before:absolute before:left-[11px] before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-gray-100 before:to-transparent">
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: idx * 0.1 }}
          className="group relative pl-10"
        >
          {/* Icon Node */}
          <div className="absolute left-0 top-0 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white border-2 border-indigo-500 shadow-sm transition-transform duration-300 group-hover:scale-125 group-hover:bg-indigo-600 group-hover:text-white">
            {type === "project" ? (
              <Briefcase size={12} className="group-hover:stroke-[3]" />
            ) : (
              <GraduationCap size={12} className="group-hover:stroke-[3]" />
            )}
          </div>

          {/* Item Content */}
          <div className="relative rounded-2xl border border-transparent p-4 transition-all duration-300 hover:bg-gray-50/50 hover:border-gray-100">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-2">
              <div className="max-w-[80%]">
                <h4 className="text-base font-black text-gray-900 tracking-tight group-hover:text-indigo-600 transition-colors">
                  {item.title || item.institution}
                </h4>
                <p className="text-xs font-bold text-indigo-500 uppercase tracking-wide mt-0.5">
                  {item.degree || (
                    <span className="flex items-center gap-1">
                      <Zap size={10} className="fill-indigo-500" />
                      {item.technologies?.join(" • ")}
                    </span>
                  )}
                </p>
              </div>

              <div className="shrink-0 bg-white px-3 py-1 rounded-xl border border-gray-100 shadow-sm">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  {item.year || "Present"}
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              {item.description || item.grade}
            </p>

            {item.link && (
              <motion.a
                whileHover={{ x: 3 }}
                href={item.link}
                className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-tighter text-indigo-600 mt-4 hover:text-indigo-700"
              >
                View Live Project
                <ExternalLink size={12} strokeWidth={3} />
              </motion.a>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};
