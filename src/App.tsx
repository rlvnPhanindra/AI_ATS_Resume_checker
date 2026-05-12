import React, { useState } from 'react';
import { UploadForm } from './components/UploadForm';
import { ResultsDashboard } from './components/ResultsDashboard';
import { extractTextFromFile } from './utils/fileExtractor';
import { analyzeResume } from './services/geminiService';
import { ATSAnalysisResult } from './types';
import { Target, Sparkles, RefreshCcw } from 'lucide-react';

export default function App() {
  const [isExtracting, setIsExtracting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<ATSAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (jobDescription: string, resumeFile: File) => {
    try {
      setError(null);
      setResult(null);
      
      setIsExtracting(true);
      const resumeText = await extractTextFromFile(resumeFile);
      setIsExtracting(false);

      if (!resumeText || resumeText.length < 50) {
        throw new Error("Could not extract sufficient text from the resume. Is it a scanned image?");
      }

      setIsAnalyzing(true);
      const analysisResult = await analyzeResume(jobDescription, resumeText);
      setResult(analysisResult);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsExtracting(false);
      setIsAnalyzing(false);
    }
  };

  const resetState = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-emerald-500/30">
      
      {/* Header */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <Target className="w-5 h-5 text-zinc-950" />
            </div>
            <span className="font-bold text-lg tracking-tight">ATS Optimizer <span className="text-emerald-400">Pro</span></span>
          </div>
          {result && (
            <button 
              onClick={resetState}
              className="text-xs font-medium text-zinc-400 hover:text-zinc-100 flex items-center gap-2 transition-colors"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              New Analysis
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        
        {/* Hero / Error State */}
        {!result && (
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Stop guessing. Start <span className="text-emerald-400">matching.</span>
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Professional-grade semantic gap analysis between your resume and the JD. Find out exactly what the recruiter's system sees.
            </p>
          </div>
        )}

        {error && (
          <div className="max-w-4xl mx-auto mb-8 bg-rose-500/10 border border-rose-500/20 rounded-xl p-4 flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-rose-400" />
            </div>
            <div>
              <h4 className="text-rose-400 font-medium">Analysis Failed</h4>
              <p className="text-zinc-300 text-sm mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Content Area */}
        {result ? (
          <ResultsDashboard result={result} />
        ) : (
          <UploadForm 
            onAnalyze={handleAnalyze} 
            isExtracting={isExtracting} 
            isAnalyzing={isAnalyzing} 
          />
        )}
        
      </main>
    </div>
  );
}
