// components/dash/AIRecommendation.jsx
import React from "react";
import { motion } from "framer-motion";
import { Zap, Sparkles, Target, Quote } from "lucide-react";

export const AIRecommendation = ({ justification, roles, score }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="relative overflow-hidden rounded-[2.5rem] bg-white p-8 border border-indigo-100 shadow-xl shadow-indigo-500/5 transition-all duration-500"
    >
      {/* Decorative Gradient Flare */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-indigo-500/10 to-blue-500/10 blur-3xl" />

      <div className="relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <Zap className="fill-white" size={28} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black tracking-tight text-gray-900">
                  AI Insights
                </h2>
                <Sparkles size={18} className="text-indigo-500 animate-pulse" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">
                Strategic Intelligence Report
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-indigo-50/50 px-5 py-2.5 rounded-2xl border border-indigo-100">
            <Target size={18} className="text-indigo-600" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-indigo-400 uppercase leading-none">
                Fit Score
              </span>
              <span className="text-lg font-black text-indigo-700 leading-none mt-1">
                {score * 10}%
              </span>
            </div>
          </div>
        </div>

        {/* Justification Box */}
        <div className="relative mb-8 p-6 bg-slate-50/50 rounded-3xl border border-slate-100/50">
          <Quote className="absolute right-6 top-6 h-12 w-12 text-indigo-200/30" />
          <p className="relative z-10 text-gray-700 font-medium leading-relaxed italic pr-10">
            {justification}
          </p>
        </div>

        {/* Roles Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="h-px flex-1 bg-indigo-50"></div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">
              Recommended Career Paths
            </p>
            <div className="h-px flex-1 bg-indigo-50"></div>
          </div>

          <div className="flex flex-wrap gap-2">
            {roles.map((role, i) => (
              <motion.span
                key={i}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "#4f46e5",
                  color: "#ffffff",
                }}
                className="rounded-xl border border-indigo-100 bg-white px-5 py-2.5 text-xs font-bold text-indigo-600 shadow-sm transition-all duration-200"
              >
                {role}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
