import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, AlertTriangle, FileCheck2, ArrowRight } from 'lucide-react';
import { ATSAnalysisResult } from '../types';
import { cn } from '../utils/cn';

interface ResultsDashboardProps {
  result: ATSAnalysisResult;
}

export function ResultsDashboard({ result }: ResultsDashboardProps) {
  // Score color logic
  const scoreColor = 
    result.match_percentage >= 80 ? 'text-emerald-400' : 
    result.match_percentage >= 50 ? 'text-amber-400' : 'text-rose-400';
    
  const scoreRing = 
    result.match_percentage >= 80 ? 'stroke-emerald-400' : 
    result.match_percentage >= 50 ? 'stroke-amber-400' : 'stroke-rose-400';

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Top Section: Score & Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Circular Progress */}
        <div className="bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/20 to-transparent pointer-events-none" />
          <h3 className="text-zinc-400 text-sm font-medium tracking-wide uppercase mb-6">Match Score</h3>
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                className="stroke-zinc-800"
                strokeWidth="12"
                fill="none"
              />
              <motion.circle
                initial={{ strokeDasharray: "0 440" }}
                animate={{ strokeDasharray: `${(result.match_percentage / 100) * 440} 440` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                cx="80"
                cy="80"
                r="70"
                className={cn(scoreRing, "transition-all duration-1000 ease-out")}
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className={cn("text-5xl font-bold tabular-nums tracking-tighter", scoreColor)}>
                {result.match_percentage}
              </span>
              <span className="text-zinc-500 text-xs mt-1">%</span>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="md:col-span-2 bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800 flex flex-col justify-center">
          <h3 className="text-zinc-400 text-sm font-medium tracking-wide uppercase mb-4 flex items-center gap-2">
            <FileCheck2 className="w-4 h-4" />
            Executive Summary
          </h3>
          <p className="text-zinc-200 text-lg leading-relaxed font-light">
            {result.executive_summary}
          </p>
        </div>
      </div>

      {/* Middle Section: Keywords & Formatting */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Keyword Gap */}
        <div className="bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800">
          <h3 className="text-zinc-400 text-sm font-medium tracking-wide uppercase mb-6">Semantic Gaps</h3>
          
          <div className="space-y-6">
            <div>
              <h4 className="flex items-center gap-2 text-rose-400 font-medium mb-3">
                <XCircle className="w-4 h-4" />
                Missing Critical (Must-Haves)
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.keyword_gap.critical.length > 0 ? result.keyword_gap.critical.map((kw, i) => (
                  <span key={i} className="px-3 py-1 bg-rose-500/10 text-rose-300 border border-rose-500/20 rounded-md text-sm">
                    {kw}
                  </span>
                )) : <span className="text-zinc-500 text-sm">No critical gaps detected.</span>}
              </div>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-amber-400 font-medium mb-3">
                <AlertTriangle className="w-4 h-4" />
                Missing Preferred (Nice-to-Haves)
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.keyword_gap.preferred.length > 0 ? result.keyword_gap.preferred.map((kw, i) => (
                  <span key={i} className="px-3 py-1 bg-amber-500/10 text-amber-300 border border-amber-500/20 rounded-md text-sm">
                    {kw}
                  </span>
                )) : <span className="text-zinc-500 text-sm">No preferred gaps detected.</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Formatting Audit */}
        <div className="bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-zinc-400 text-sm font-medium tracking-wide uppercase">ATS Format Audit</h3>
            <span className={cn(
              "px-3 py-1 rounded-full text-xs font-bold",
              result.formatting.score >= 8 ? "bg-emerald-500/20 text-emerald-400" :
              result.formatting.score >= 5 ? "bg-amber-500/20 text-amber-400" : "bg-rose-500/20 text-rose-400"
            )}>
              {result.formatting.score} / 10
            </span>
          </div>
          
          {result.formatting.flags.length > 0 ? (
            <ul className="space-y-4">
              {result.formatting.flags.map((flag, i) => (
                <li key={i} className="flex items-start gap-3 bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50">
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span className="text-zinc-300 text-sm">{flag}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center justify-center h-40 text-emerald-400/50">
              <CheckCircle2 className="w-12 h-12 mb-3 opacity-50" />
              <p className="text-sm font-medium">Clean and parsable formatting.</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Section: Bullet Point Optimization */}
      <div className="bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800">
        <h3 className="text-zinc-400 text-sm font-medium tracking-wide uppercase mb-6">Bullet Point Optimizations (XYZ Formula)</h3>
        
        <div className="space-y-6">
          {result.bullet_point_optimizations.map((item, i) => (
            <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Original */}
              <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-800/80">
                <p className="text-xs text-rose-400 font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <XCircle className="w-3.5 h-3.5" /> Before
                </p>
                <p className="text-zinc-400 font-serif italic mb-4">"{item.original}"</p>
                
                <div className="text-xs bg-zinc-900 p-3 rounded-md text-zinc-500 border border-zinc-800/50">
                  <strong className="text-zinc-400 block mb-1">Critique:</strong>
                  {item.reasoning}
                </div>
              </div>

              {/* Optimized */}
              <div className="bg-emerald-950/20 p-5 rounded-xl border border-emerald-900/30">
                <p className="text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Google XYZ Optimized
                </p>
                <p className="text-zinc-100 font-medium">"{item.optimized}"</p>
                
                <div className="mt-4 flex items-center gap-2 text-xs text-emerald-500/70">
                  <ArrowRight className="w-3 h-3" />
                  Action-oriented and result-driven
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
