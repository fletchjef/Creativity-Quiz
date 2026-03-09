import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, RotateCcw, Palette, Sparkles, User, BookOpen, 
  PenTool, Camera, Scissors, Type, Share2, MousePointer2, Wand2, Loader2
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { QUESTIONS, PRIMARY_TYPES, SUBTYPES, SYNERGY_MAP } from './constants';
import { QuizState } from './types';

const FloatingIcon = ({ icon: Icon, delay, x, y }: { icon: any, delay: number, x: string, y: string }) => (
  <motion.div
    className="absolute text-accent/20 pointer-events-none"
    style={{ left: x, top: y }}
    animate={{
      y: [0, -20, 0],
      rotate: [0, 10, -10, 0],
    }}
    transition={{
      duration: 5 + Math.random() * 5,
      repeat: Infinity,
      delay: delay,
      ease: "easeInOut"
    }}
  >
    <Icon size={48} />
  </motion.div>
);

export default function App() {
  const [state, setState] = useState<QuizState>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [customPrompt, setCustomPrompt] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleStart = () => {
    setState('quiz');
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setCustomPrompt(null);
  };

  const handleSelect = (value: number) => {
    setSelectedOption(value);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const newAnswers = [...answers, selectedOption];
    setAnswers(newAnswers);
    setSelectedOption(null);
    
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setState('result');
    }
  };

  const results = useMemo(() => {
    if (state !== 'result') return null;

    const totalScore = answers.reduce((acc, val) => acc + val, 0);
    const primaryType = PRIMARY_TYPES.find(t => totalScore >= t.min && totalScore <= t.max) || PRIMARY_TYPES[0];

    // Find most frequent number
    const counts: Record<number, number> = {};
    answers.forEach(val => {
      counts[val] = (counts[val] || 0) + 1;
    });

    let mostFrequent = 1;
    let maxCount = 0;
    Object.entries(counts).forEach(([val, count]) => {
      if (count > maxCount) {
        maxCount = count;
        mostFrequent = Number(val);
      }
    });

    const subtype = SUBTYPES.find(s => s.id === mostFrequent) || SUBTYPES[0];
    const synergy = SYNERGY_MAP[primaryType.title]?.[subtype.title] || "Creative Professional";

    return {
      totalScore,
      primaryType,
      subtype,
      synergy
    };
  }, [state, answers]);

  const generateNewPrompt = async () => {
    if (!results) return;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are an art coach. Based on the user's creative profile:
Primary Type: ${results.primaryType.title}
Subtype: ${results.subtype.title}
Interpretation: ${results.subtype.description}

Generate a single, short, actionable 'Immediate Art Prompt' (under 50 words) that the user can try right now. It should be inspiring, specific to their creative instincts, and different from their previous prompt. Do not include any introductory text, just the prompt itself.`,
      });
      
      if (response.text) {
        setCustomPrompt(response.text.trim());
      }
    } catch (error) {
      console.error("Error generating prompt:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const progress = ((currentQuestionIndex) / QUESTIONS.length) * 100;

  const currentBg = results?.primaryType.bgImage || "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1920&auto=format&fit=crop";

  // Send height to parent for auto-resizing if embedded
  React.useEffect(() => {
    const sendHeight = () => {
      const height = document.documentElement.scrollHeight;
      window.parent.postMessage({ type: 'setHeight', height }, '*');
    };

    // Send on mount and whenever the state changes
    sendHeight();
    
    // Also send on window resize
    window.addEventListener('resize', sendHeight);
    
    // Create an observer to catch content changes
    const observer = new MutationObserver(sendHeight);
    observer.observe(document.body, { attributes: true, childList: true, subtree: true });

    return () => {
      window.removeEventListener('resize', sendHeight);
      observer.disconnect();
    };
  }, [state, currentQuestionIndex, results, customPrompt]);

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 md:p-8 overflow-x-hidden">
      {/* Creative Background Wallpaper */}
      <motion.div 
        key={currentBg}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url("${currentBg}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-referrer'
        }}
      />
      {/* Subtle Overlay for better readability */}
      <div className="fixed inset-0 z-[1] bg-warm-bg/20 backdrop-blur-[1px]" />

      {/* Floating Creative Icons */}
      <div className="fixed inset-0 z-[2] pointer-events-none overflow-hidden hidden md:block">
        <FloatingIcon icon={Palette} delay={0} x="10%" y="15%" />
        <FloatingIcon icon={PenTool} delay={1} x="85%" y="20%" />
        <FloatingIcon icon={Camera} delay={2} x="15%" y="75%" />
        <FloatingIcon icon={Scissors} delay={3} x="80%" y="80%" />
        <FloatingIcon icon={Type} delay={4} x="75%" y="40%" />
        <FloatingIcon icon={Share2} delay={5} x="5%" y="45%" />
      </div>

      <div className="max-w-2xl w-full relative z-10">
        <AnimatePresence mode="wait">
          {state === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="card p-8 md:p-12 text-center"
            >
              <div className="mb-6 inline-flex p-4 bg-accent/10 rounded-full text-accent">
                <Palette size={48} />
              </div>
              <h1 className="text-4xl md:text-5xl font-serif mb-4 text-stone-900">
                What is your <br />
                <span className="italic">Creative Instinct?</span>
              </h1>
              <p className="text-stone-600 mb-8 max-w-md mx-auto leading-relaxed">
                Creativity is not a single talent. It is a combination of instincts. 
                Take this 10-question quiz to discover your primary creative type and your unique subtype.
              </p>
              <button
                onClick={handleStart}
                className="accent-button flex items-center justify-center gap-2 mx-auto group"
              >
                Start the Quiz
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}

          {state === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="card p-8 md:p-12"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-xs font-medium uppercase tracking-widest text-stone-400">
                  Question {currentQuestionIndex + 1} of {QUESTIONS.length}
                </span>
                <div className="w-32 h-1 bg-stone-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <h2 className="text-2xl md:text-3xl font-serif mb-8 text-stone-900 leading-tight">
                {QUESTIONS[currentQuestionIndex].text}
              </h2>

              <div className="grid gap-3 mb-8">
                {QUESTIONS[currentQuestionIndex].options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option.value)}
                    className={`text-left p-4 rounded-2xl border transition-all group flex items-center gap-4 ${
                      selectedOption === option.value
                        ? 'border-accent bg-accent/10 ring-1 ring-accent'
                        : 'border-stone-200 hover:border-accent hover:bg-accent/5'
                    }`}
                  >
                    <div className={`w-8 h-8 shrink-0 rounded-full border flex items-center justify-center transition-all ${
                      selectedOption === option.value
                        ? 'border-accent bg-accent text-white'
                        : 'border-stone-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white'
                    }`}>
                      <span className="text-xs font-bold">{option.value}</span>
                    </div>
                    <span className={`transition-colors leading-tight ${
                      selectedOption === option.value ? 'text-stone-900 font-medium' : 'text-stone-700 group-hover:text-stone-900'
                    }`}>
                      {option.label}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleNext}
                  disabled={selectedOption === null}
                  className={`accent-button flex items-center gap-2 group ${
                    selectedOption === null ? 'opacity-50 cursor-not-allowed grayscale' : ''
                  }`}
                >
                  {currentQuestionIndex === QUESTIONS.length - 1 ? 'See Results' : 'Next Question'}
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {state === 'result' && results && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="card p-8 md:p-12 text-center">
                <div className="mb-4 text-xs font-medium uppercase tracking-widest text-stone-400">
                  Your Creative Result
                </div>
                <h1 className="text-4xl md:text-5xl font-serif mb-2 text-stone-900">
                  {results.subtype.title}
                </h1>
                <div className="text-xl md:text-2xl font-serif italic text-accent mb-6">
                  — {results.primaryType.title} Primary Type
                </div>

                <div className="mb-8 p-4 bg-accent/5 rounded-2xl border border-accent/10">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent/60 mb-1">
                    Creative Synergy
                  </div>
                  <div className="text-2xl font-serif text-stone-900">
                    {results.synergy}
                  </div>
                </div>
                
                <div className="h-px bg-stone-100 w-full mb-8" />
                
                <p className="text-stone-600 leading-relaxed mb-8 max-w-lg mx-auto">
                  {results.primaryType.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  <div className="p-6 rounded-3xl bg-stone-50 border border-stone-100">
                    <div className="flex items-center gap-2 text-accent mb-3">
                      <Sparkles size={18} />
                      <span className="text-xs font-bold uppercase tracking-wider">Art to Try</span>
                    </div>
                    <ul className="space-y-1">
                      {results.subtype.artToTry.map(art => (
                        <li key={art} className="text-stone-700 font-serif italic">{art}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-6 rounded-3xl bg-stone-50 border border-stone-100">
                    <div className="flex items-center gap-2 text-accent mb-3">
                      <User size={18} />
                      <span className="text-xs font-bold uppercase tracking-wider">Archetype</span>
                    </div>
                    <p className="text-stone-900 font-serif italic mb-2">{results.subtype.archetype}</p>
                    <p className="text-xs text-stone-500 leading-relaxed">{results.subtype.archetypeBio}</p>
                  </div>
                </div>
              </div>

              <div className="card p-8 md:p-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-accent/10 rounded-xl text-accent">
                    <BookOpen size={24} />
                  </div>
                  <h3 className="text-2xl font-serif">Subtype Interpretation</h3>
                </div>
                <p className="text-stone-600 leading-relaxed mb-8">
                  {results.subtype.description}
                </p>
                
                <div className="p-8 rounded-[24px] bg-accent text-white relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 opacity-80">
                        <RotateCcw size={16} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Immediate Art Prompt</span>
                      </div>
                      <button 
                        onClick={generateNewPrompt}
                        disabled={isGenerating}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-[10px] font-bold uppercase tracking-wider disabled:opacity-50"
                      >
                        {isGenerating ? (
                          <Loader2 size={12} className="animate-spin" />
                        ) : (
                          <Wand2 size={12} />
                        )}
                        {isGenerating ? 'Generating...' : 'New Prompt'}
                      </button>
                    </div>
                    <h4 className="text-xl font-serif mb-4 italic">Try this right now:</h4>
                    <p className="text-white/90 leading-relaxed min-h-[3rem]">
                      {customPrompt || results.subtype.prompt}
                    </p>
                  </div>
                  <div className="absolute -right-8 -bottom-8 opacity-10 rotate-12">
                    <Palette size={160} />
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-6 pt-4">
                <div className="text-center max-w-sm">
                  <p className="text-[10px] text-stone-400 uppercase tracking-widest leading-relaxed">
                    Calculated via the 1–6 system: <br />
                    Total Score ({results.totalScore}) → Primary Type <br />
                    Most Frequent Answer → Subtype
                  </p>
                </div>
                <button
                  onClick={handleStart}
                  className="flex items-center gap-2 text-stone-400 hover:text-accent transition-colors text-sm font-medium uppercase tracking-widest"
                >
                  <RotateCcw size={16} />
                  Retake Quiz
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
