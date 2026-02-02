'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, Trophy, ChevronRight, AlertCircle, RefreshCcw, Brain, BarChart3, Clock, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import questionsData from '../data/questions.json';

// Types
type Question = {
  id: number;
  question_text: string;
  options: {
    [key: string]: string;
  };
  correct_answer: string;
  explanation: string;
};

type Step = 'landing' | 'test' | 'results';

export default function IQTestApp() {
  const [step, setStep] = useState<Step>('landing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(20 * 60); // 20 minutes in seconds
  const [score, setScore] = useState(0);
  const [iqScore, setIqScore] = useState(0);

  // Timer logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === 'test' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleFinish();
    }
    return () => clearInterval(timer);
  }, [step, timeLeft]);

  const handleStart = () => {
    setStep('test');
    setTimeLeft(20 * 60);
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  const handleAnswer = (option: string) => {
    setAnswers({ ...answers, [questionsData[currentQuestionIndex].id]: option });
    
    if (currentQuestionIndex < questionsData.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleFinish();
    }
  };

  const handleFinish = useCallback(() => {
    let correctCount = 0;
    questionsData.forEach((q) => {
      if (answers[q.id] === q.correct_answer) {
        correctCount++;
      }
    });

    setScore(correctCount);
    // Rough IQ estimation: base 100 + (score - 12.5) * 4
    // 25 questions, average is 12.5. 25 correct = 100 + 50 = 150.
    const calculatedIq = 100 + Math.round((correctCount - 12.5) * 3.2);
    setIqScore(Math.max(70, Math.min(160, calculatedIq)));
    setStep('results');
    
    if (correctCount > 15) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [answers]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100">
      <AnimatePresence mode="wait">
        {step === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-4xl mx-auto px-6 py-20 flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mb-8">
              <Brain className="w-10 h-10 text-blue-600" />
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
              Standardized <span className="text-blue-600">IQ Challenge</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl leading-relaxed">
              Measure your cognitive potential with our professionally designed logical assessment. 
              This test evaluates pattern recognition, mathematical reasoning, and verbal logic.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full max-w-3xl">
              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center">
                <BarChart3 className="w-8 h-8 text-blue-500 mb-4" />
                <h3 className="font-bold mb-1">25 Questions</h3>
                <p className="text-sm text-gray-500">Medium to Hard</p>
              </div>
              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center">
                <Clock className="w-8 h-8 text-blue-500 mb-4" />
                <h3 className="font-bold mb-1">20 Minutes</h3>
                <p className="text-sm text-gray-500">Time-limited assessment</p>
              </div>
              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center">
                <CheckCircle2 className="w-8 h-8 text-blue-500 mb-4" />
                <h3 className="font-bold mb-1">Instant Results</h3>
                <p className="text-sm text-gray-500">Full score breakdown</p>
              </div>
            </div>

            <button
              onClick={handleStart}
              className="group bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full text-lg font-bold transition-all shadow-lg hover:shadow-blue-200 flex items-center gap-2"
            >
              Start Your Assessment
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="mt-8 text-sm text-gray-400">No registration required. Free access.</p>
          </motion.div>
        )}

        {step === 'test' && (
          <motion.div
            key="test"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-3xl mx-auto px-6 py-12"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Brain className="w-6 h-6 text-blue-600" />
                </div>
                <span className="font-bold text-lg">IQ Test</span>
              </div>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono font-bold ${timeLeft < 60 ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-600'}`}>
                <Timer className="w-5 h-5" />
                {formatTime(timeLeft)}
              </div>
            </div>

            {/* Progress */}
            <div className="mb-12">
              <div className="flex justify-between text-sm font-bold text-gray-400 mb-3">
                <span>Question {currentQuestionIndex + 1} of {questionsData.length}</span>
                <span>{Math.round(((currentQuestionIndex + 1) / questionsData.length) * 100)}% Complete</span>
              </div>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: `${((currentQuestionIndex + 1) / questionsData.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Card */}
            <motion.div
              key={currentQuestionIndex}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="premium-card rounded-3xl p-8 md:p-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-10 leading-snug">
                {questionsData[currentQuestionIndex].question_text}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(questionsData[currentQuestionIndex].options).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => handleAnswer(key)}
                    className="flex items-center gap-4 p-5 rounded-2xl border-2 border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all text-left font-semibold group"
                  >
                    <span className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {key}
                    </span>
                    <span className="text-lg">{value}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            <div className="mt-8 flex items-center gap-2 text-gray-400 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>You cannot go back to previous questions.</span>
            </div>
          </motion.div>
        )}

        {step === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto px-6 py-20 flex flex-col items-center"
          >
            <div className="w-24 h-24 bg-green-100 rounded-3xl flex items-center justify-center mb-10">
              <Trophy className="w-12 h-12 text-green-600" />
            </div>
            
            <h2 className="text-4xl font-extrabold mb-2">Assessment Complete!</h2>
            <p className="text-gray-500 mb-10 text-lg">Detailed analysis of your cognitive profile</p>

            <div className="grid grid-cols-2 gap-6 w-full mb-12">
              <div className="premium-card rounded-3xl p-8 text-center bg-gray-50/50">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Your IQ Score</p>
                <p className="text-6xl font-black text-blue-600">{iqScore}</p>
              </div>
              <div className="premium-card rounded-3xl p-8 text-center bg-gray-50/50">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Accuracy</p>
                <p className="text-6xl font-black text-gray-900">{Math.round((score / questionsData.length) * 100)}%</p>
              </div>
            </div>

            <div className="w-full premium-card rounded-3xl p-8 mb-12">
              <h3 className="font-bold text-xl mb-6">IQ Classification</h3>
              <div className="space-y-4">
                {[
                  { range: '130+', label: 'Very Superior', color: 'bg-blue-600' },
                  { range: '120-129', label: 'Superior', color: 'bg-blue-400' },
                  { range: '110-119', label: 'High Average', color: 'bg-green-500' },
                  { range: '90-109', label: 'Average', color: 'bg-yellow-500' },
                  { range: 'Less than 90', label: 'Below Average', color: 'bg-red-400' }
                ].map((item, idx) => {
                  const isActive = (iqScore >= 130 && item.range === '130+') || 
                                   (iqScore >= 120 && iqScore <= 129 && item.range === '120-129') ||
                                   (iqScore >= 110 && iqScore <= 119 && item.range === '110-119') ||
                                   (iqScore >= 90 && iqScore <= 109 && item.range === '90-109') ||
                                   (iqScore < 90 && item.range === 'Less than 90');
                  
                  return (
                    <div key={idx} className={`flex items-center justify-between p-3 rounded-xl transition-all ${isActive ? 'bg-blue-50 ring-2 ring-blue-500' : ''}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${item.color}`} />
                        <span className={`font-semibold ${isActive ? 'text-blue-700' : 'text-gray-600'}`}>{item.label}</span>
                      </div>
                      <span className={`font-mono ${isActive ? 'text-blue-700 font-bold' : 'text-gray-400'}`}>{item.range}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => setStep('landing')}
              className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors font-bold"
            >
              <RefreshCcw className="w-5 h-5" />
              Retake Test
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
