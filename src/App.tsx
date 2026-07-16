import React, { useState, useRef } from 'react';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  File, 
  X, 
  ClipboardList,
  BookOpen,
  Award,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const wordCount = description.trim() === '' ? 0 : description.trim().split(/\s+/).length;
  const isDescriptionValid = wordCount >= 200;
  const isFileValid = file !== null;
  const isFormValid = isDescriptionValid && isFileValid;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    
    setIsSubmitting(true);
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const resetForm = () => {
    setFile(null);
    setDescription('');
    setIsSuccess(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F7F5] text-[#2D3A30] font-sans flex flex-col selection:bg-[#B7E4C7] selection:text-[#1B4332]">
      
      {/* Header Section (from Theme) */}
      <header className="h-20 bg-[#1B4332] text-[#F8FAF9] flex items-center justify-between px-4 md:px-8 border-b border-[#2D3A30]/10 shrink-0">
        <div>
          <h1 className="text-lg md:text-xl font-semibold tracking-tight">Medical Writing Internship Portfolio</h1>
          <p className="text-[10px] md:text-xs opacity-80 uppercase tracking-widest hidden sm:block">Clinical Documentation & Regulatory Research</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium">Sarah Jenkins</p>
            <p className="text-[10px] opacity-70">Intern ID: MED-2024-081</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#40916C] border border-[#F8FAF9]/20 flex items-center justify-center font-bold text-sm shrink-0">SJ</div>
        </div>
      </header>

      <div className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 md:py-12 flex flex-col">
        
        {/* Original Header */}
        <header className="mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 px-2 py-1 bg-[#D8E2DC] text-[#1B4332] text-[10px] font-bold rounded uppercase mb-4">
            <ClipboardList className="w-3 h-3" />
            Week 1 Task
          </div>
          <h1 className="text-3xl md:text-4xl font-serif text-[#1B4332] mb-4">
            Clinical Trial Report Planning and Research
          </h1>
          <p className="text-sm md:text-base text-[#2D3A30]/80 max-w-3xl leading-relaxed">
            Develop a comprehensive plan and preliminary research outline for creating a clinical trial report.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 flex-1">
          
          {/* Instructions Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <section className="bg-white border border-[#D8E2DC] rounded-2xl p-6 shadow-sm">
              <h2 className="flex items-center gap-2 font-serif text-lg text-[#1B4332] mb-4">
                <BookOpen className="w-5 h-5 text-[#40916C]" />
                Objective & Description
              </h2>
              <div className="space-y-4 text-sm text-[#2D3A30]/80 leading-relaxed">
                <p>
                  As a Medical Writing Intern, you will simulate the initial stages of preparing a clinical trial report by researching relevant medical topics and organizing a structured approach to the report.
                </p>
                <p>
                  You are required to conduct thorough research on a hypothetical clinical trial involving a new drug or treatment. Your task includes identifying the trial's objective, patient population, methodology, and key endpoints. You should also review public regulatory guidelines and recent clinical studies as references. 
                </p>
                <p>
                  Based on your research, develop a detailed outline for the clinical trial report. The outline must include sections such as Introduction, Methodology, Results, Discussion, and Conclusion, along with sub-points that describe the content for each section.
                </p>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
              <section className="bg-white border border-[#D8E2DC] rounded-2xl p-6 shadow-sm">
                <h2 className="flex items-center gap-2 font-serif text-lg text-[#1B4332] mb-4">
                  <ClipboardList className="w-5 h-5 text-[#40916C]" />
                  Key Steps
                </h2>
                <ul className="space-y-3 text-xs text-[#2D3A30]/80">
                  <li className="flex gap-3">
                    <div className="w-5 h-5 rounded bg-[#95D5B2]/30 flex-shrink-0 flex items-center justify-center text-[#1B4332] font-bold text-[10px]">1</div>
                    <span>Conduct independent research on a relevant medical topic using publicly available data sources.</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-5 h-5 rounded bg-[#95D5B2]/30 flex-shrink-0 flex items-center justify-center text-[#1B4332] font-bold text-[10px]">2</div>
                    <span>Review industry guidelines and best practices for clinical trial reporting.</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-5 h-5 rounded bg-[#95D5B2]/30 flex-shrink-0 flex items-center justify-center text-[#1B4332] font-bold text-[10px]">3</div>
                    <span>Create a comprehensive outline that includes all necessary sections and sub-sections in the report.</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-5 h-5 rounded bg-[#95D5B2]/30 flex-shrink-0 flex items-center justify-center text-[#1B4332] font-bold text-[10px]">4</div>
                    <span>Explain your rationale for the structure and content placement within each section.</span>
                  </li>
                </ul>
              </section>

              <section className="bg-white border border-[#D8E2DC] rounded-2xl p-6 shadow-sm">
                <h2 className="flex items-center gap-2 font-serif text-lg text-[#1B4332] mb-4">
                  <Award className="w-5 h-5 text-[#40916C]" />
                  Evaluation Criteria
                </h2>
                <p className="text-xs text-[#2D3A30]/80 leading-relaxed">
                  Evaluation will be based on the clarity and thoroughness of your research, the logical structure of your outline, adherence to industry guidelines, and the overall presentation of your rationale and planning process.
                </p>
              </section>
            </div>
          </div>

          {/* Submission Column */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#D8E2DC] rounded-2xl p-6 md:p-8 shadow-sm flex flex-col sticky top-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-lg text-[#1B4332]">Submit your work</h2>
                <div className="text-xs text-[#40916C] flex items-center gap-2 italic hidden sm:flex">
                  <span>Submission Required</span>
                  <div className="w-2 h-2 rounded-full bg-[#40916C] animate-pulse"></div>
                </div>
              </div>
              
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-16 h-16 bg-[#B7E4C7] text-[#1B4332] rounded-full flex items-center justify-center mb-6">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-serif text-[#1B4332] mb-2">Submission Successful</h3>
                    <p className="text-sm text-[#2D3A30]/70 mb-8">
                      Your clinical trial report outline has been securely submitted for evaluation.
                    </p>
                    <button 
                      onClick={resetForm}
                      className="text-[#40916C] font-semibold hover:text-[#1B4332] hover:underline flex items-center gap-1 transition-colors text-sm"
                    >
                      Submit another file
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                  >
                    
                    {/* File Upload Area */}
                    <div>
                      <label className="text-xs font-bold uppercase text-[#2D3A30]/60 mb-2 block">
                        Upload your report file
                      </label>
                      <div 
                        className={`relative border-2 border-dashed rounded-xl p-6 transition-colors group cursor-pointer ${
                          file ? 'border-[#40916C] bg-[#F9FBFA]' : 'border-[#D8E2DC] hover:border-[#40916C] bg-[#F9FBFA]'
                        }`}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        onClick={() => !file && fileInputRef.current?.click()}
                      >
                        <input 
                          type="file" 
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          accept=".pdf,.doc,.docx"
                          className="hidden" 
                        />
                        
                        {file ? (
                          <div className="flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center gap-3 overflow-hidden">
                              <div className="p-2 bg-[#B7E4C7] text-[#1B4332] rounded-lg shrink-0">
                                <FileText className="w-6 h-6" />
                              </div>
                              <div className="truncate">
                                <p className="text-sm font-medium text-[#1B4332] truncate">{file.name}</p>
                                <p className="text-xs text-[#2D3A30]/60">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                              </div>
                            </div>
                            <button 
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setFile(null); }}
                              className="p-1 text-[#2D3A30]/40 hover:text-[#1B4332] hover:bg-[#D8E2DC] rounded-full transition-colors"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        ) : (
                          <div className="text-center flex flex-col items-center">
                            <div className="w-10 h-10 bg-[#D8E2DC] rounded-full flex items-center justify-center mb-2 group-hover:bg-[#B7E4C7] transition-colors">
                              <Upload className="w-5 h-5 text-[#1B4332]" />
                            </div>
                            <span className="text-[10px] font-medium text-gray-500 mb-1">
                              Drag & drop or <span className="text-[#1B4332] underline">browse</span>
                            </span>
                            <span className="text-[9px] text-gray-400 mt-1">Supports Word (.doc, .docx) or PDF</span>
                          </div>
                        )}
                      </div>
                      {!isFileValid && (
                        <p className="text-[10px] text-gray-500 mt-2 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          Expected Deliverable: Word or PDF file
                        </p>
                      )}
                    </div>

                    {/* Description Textarea */}
                    <div>
                      <div className="flex justify-between items-baseline mb-2">
                        <label htmlFor="description" className="text-xs font-bold uppercase text-[#2D3A30]/60">
                          Description
                        </label>
                        <span className={`text-[10px] font-medium ${wordCount >= 200 ? 'text-[#40916C]' : 'text-gray-400'}`}>
                          {wordCount} / 200+ words
                        </span>
                      </div>
                      <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Please write a detailed description of the report you are submitting. This will help the evaluator understand your work better."
                        className={`w-full min-h-[160px] bg-[#F9FBFA] p-4 text-xs leading-relaxed rounded-xl border focus:ring-1 focus:ring-[#40916C] focus:border-[#40916C] outline-none resize-y transition-shadow ${
                          description.length > 0 && !isDescriptionValid 
                            ? 'border-red-300 focus:border-red-400 focus:ring-red-200' 
                            : isDescriptionValid
                              ? 'border-[#40916C]'
                              : 'border-[#D8E2DC]'
                        }`}
                      />
                      {description.length > 0 && !isDescriptionValid && (
                        <p className="text-[10px] text-red-500 mt-2 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          Minimum 200 words required (currently {wordCount})
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        disabled={!isFormValid || isSubmitting}
                        className={`w-full md:w-auto px-10 py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md ${
                          isFormValid 
                            ? 'bg-[#1B4332] text-white hover:bg-[#2D6A4F]' 
                            : 'bg-[#D8E2DC] text-[#2D3A30]/50 cursor-not-allowed shadow-none'
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Final Task
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
          
        </main>
      </div>

      {/* Footer / Status Bar */}
      <footer className="h-10 bg-white border-t border-[#D8E2DC] px-4 md:px-8 flex items-center justify-between text-[10px] text-gray-400 shrink-0">
        <div className="flex gap-4">
          <span>Version 1.2.0-Alpha</span>
          <span className="hidden sm:inline">&bull;</span>
          <span className="hidden sm:inline">System Status: <span className="text-[#40916C] font-bold">Secure</span></span>
        </div>
        <p>&copy; 2024 Clinical Research Learning Management System</p>
      </footer>
    </div>
  );
}

