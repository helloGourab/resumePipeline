// components/dash/ExperienceTimeline.jsx
import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

export const ExperienceTimeline = ({ experiences }) => {
  return (
    <div className="relative space-y-10 before:absolute before:inset-0 before:ml-2.5 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-indigo-200 before:to-transparent">
      {experiences.map((exp, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          className="relative pl-10 group"
        >
          {/* Timeline Dot & Icon */}
          <div className="absolute left-0 top-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.2, rotate: 360 }}
              className="z-10 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)] ring-4 ring-white transition-transform"
            >
              <Briefcase size={10} strokeWidth={3} />
            </motion.div>
          </div>

          {/* Content Card */}
          <motion.div
            whileHover={{ x: 5 }}
            className="rounded-[2rem] border border-transparent p-6 transition-all duration-300 hover:border-indigo-100 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/5"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-4">
              <div>
                <h4 className="text-xl font-black text-gray-900 tracking-tight group-hover:text-indigo-600 transition-colors">
                  {exp.role}
                </h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-indigo-600 font-black text-sm uppercase tracking-wider">
                    {exp.company}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-gray-50 px-4 py-1.5 rounded-2xl border border-gray-100 h-fit">
                <Calendar size={12} className="text-gray-400" />
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
                  {exp.duration}
                </span>
              </div>
            </div>

            {/* Bullet Points with staggered fade-in */}
            <ul className="space-y-3">
              {exp.description.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: idx * 0.1 + i * 0.05 }}
                  className="flex items-start gap-3 text-sm text-gray-600 leading-relaxed"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.6)]" />
                  <span className="group-hover:text-gray-900 transition-colors">
                    {point}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};
