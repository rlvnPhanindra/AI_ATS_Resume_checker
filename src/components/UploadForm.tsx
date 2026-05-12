import React from 'react';
import { Upload, FileText, Briefcase, ChevronRight, Activity } from 'lucide-react';
import { cn } from '../utils/cn';

interface UploadFormProps {
  onAnalyze: (jobDescription: string, resumeFile: File) => void;
  isExtracting: boolean;
  isAnalyzing: boolean;
}

export function UploadForm({ onAnalyze, isExtracting, isAnalyzing }: UploadFormProps) {
  const [jobDescription, setJobDescription] = React.useState('');
  const [resumeFile, setResumeFile] = React.useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (jobDescription.trim().length < 50) {
      alert("Job description is too short. Please provide more context.");
      return;
    }
    if (!resumeFile) {
      alert("Please upload a resume.");
      return;
    }
    onAnalyze(jobDescription, resumeFile);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto space-y-8 bg-zinc-900/50 p-6 sm:p-10 rounded-2xl border border-zinc-800">
      <div className="space-y-4">
        <label htmlFor="jd" className="block text-sm font-medium text-zinc-300 flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-emerald-400" />
          Job Description
        </label>
        <textarea
          id="jd"
          rows={6}
          className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl p-4 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-none transition-all"
          placeholder="Paste the complete job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          required
        />
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-zinc-300 flex items-center gap-2">
          <FileText className="w-4 h-4 text-blue-400" />
          Candidate Resume (PDF/DOCX)
        </label>
        <div className="relative group">
          <input
            type="file"
            id="resume"
            accept=".pdf,.docx,.txt"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            required
          />
          <div className={cn(
            "w-full bg-zinc-950/50 border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-zinc-400 transition-all",
            resumeFile ? "border-emerald-500/50 bg-emerald-500/5" : "border-zinc-800 group-hover:border-zinc-700"
          )}>
            <Upload className={cn("w-8 h-8 mb-4", resumeFile ? "text-emerald-400" : "text-zinc-500")} />
            {resumeFile ? (
              <div className="text-center">
                <p className="text-sm font-medium text-zinc-200">{resumeFile.name}</p>
                <p className="text-xs text-zinc-500 mt-1">{(resumeFile.size / 1024).toFixed(1)} KB</p>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-sm font-medium text-zinc-300">Click or drag file to upload</p>
                <p className="text-xs text-zinc-500 mt-1">Supports PDF, DOCX, TXT</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={!jobDescription || !resumeFile || isExtracting || isAnalyzing}
          className="relative overflow-hidden group bg-zinc-100 text-zinc-900 hover:bg-white px-8 py-3 rounded-lg font-semibold tracking-wide flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isExtracting ? (
            <>
              <Activity className="w-5 h-5 animate-pulse" />
              Extracting Text...
            </>
          ) : isAnalyzing ? (
            <>
              <Activity className="w-5 h-5 animate-pulse" />
              Analyzing Geometry...
            </>
          ) : (
            <>
              Analyze Match
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
