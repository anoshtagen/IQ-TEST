"use client";

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Award, RotateCcw, Home, ChevronRight, CheckCircle2, Brain } from 'lucide-react';
import { getIQResult } from '@/lib/iq-logic';

interface ResultsProps {
    score: number;
    total: number;
    onReset: () => void;
}

const Results: React.FC<ResultsProps> = ({ score, total, onReset }) => {
    const result = getIQResult(score);
    const percentage = Math.round((score / total) * 100);

    useEffect(() => {
        if (score >= 15) {
            const duration = 3 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

            const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

            const interval: any = setInterval(function () {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                const particleCount = 50 * (timeLeft / duration);
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
            }, 250);
        }
    }, [score]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-zinc-100"
            >
                {/* Header Gradient */}
                <div className={`h-4 bg-gradient-to-r ${result.color}`} />

                <div className="p-8 md:p-12">
                    <div className="flex flex-col items-center text-center space-y-6">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className={`w-20 h-20 rounded-full bg-gradient-to-br ${result.color} flex items-center justify-center text-white shadow-lg`}
                        >
                            <Award size={40} />
                        </motion.div>

                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold text-zinc-900 tracking-tight">Test Complete</h2>
                            <p className="text-zinc-500 font-medium">Your cognitive profile has been analyzed.</p>
                        </div>

                        {/* IQ Display */}
                        <div className="relative py-8 px-12 bg-zinc-50 rounded-2xl border border-zinc-100 w-full max-w-sm">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-white border border-zinc-200 rounded-full shadow-sm text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                                Estimated IQ Range
                            </div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-zinc-900 to-zinc-600"
                            >
                                {result.iqRange}
                            </motion.div>
                            <div className="mt-2 font-bold text-zinc-900 text-xl tracking-wide uppercase">
                                {result.label}
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                            <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100 text-left">
                                <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">Score</div>
                                <div className="text-2xl font-bold text-zinc-900">{score} <span className="text-sm font-medium text-zinc-400">/ {total}</span></div>
                            </div>
                            <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100 text-left">
                                <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">Accuracy</div>
                                <div className="text-2xl font-bold text-zinc-900">{percentage}%</div>
                            </div>
                        </div>

                        <p className="text-zinc-600 leading-relaxed text-sm max-w-lg">
                            {result.description}
                        </p>

                        <div className="w-full h-px bg-zinc-100 my-4" />

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-3 w-full">
                            <button
                                onClick={onReset}
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-zinc-900 text-white rounded-xl font-bold hover:bg-zinc-800 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-zinc-200"
                            >
                                <RotateCcw size={18} />
                                Retake Test
                            </button>
                            <button
                                onClick={() => window.location.href = '/'}
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-white text-zinc-900 border border-zinc-200 rounded-xl font-bold hover:bg-zinc-50 transition-all hover:scale-[1.02] active:scale-[0.98]"
                            >
                                <Home size={18} />
                                Back to Start
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8 flex items-center gap-2 text-zinc-400 text-sm"
            >
                <Brain size={16} />
                <span>Scores are based on standard algorithmic calculations</span>
            </motion.div>
        </div>
    );
};

export default Results;
