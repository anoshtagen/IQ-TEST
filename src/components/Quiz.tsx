"use client";

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { questions, Question } from '@/data/questions';
import Results from './Results';
import { Clock, ChevronRight, Sparkles, Brain } from 'lucide-react';

const TOTAL_TIME = 20 * 60; // 20 minutes in seconds

// Shuffle function to randomize array
const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

const Quiz = () => {
    // Randomize questions on component mount
    const shuffledQuestions = useMemo(() => shuffleArray(questions), []);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [answers, setAnswers] = useState<number[]>([]);
    const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);

    const finishQuiz = useCallback(() => {
        let totalScore = 0;
        answers.forEach((ans, index) => {
            if (ans === shuffledQuestions[index].correctIndex) {
                totalScore++;
            }
        });
        setScore(totalScore);
        setIsFinished(true);
    }, [answers, shuffledQuestions]);

    useEffect(() => {
        if (timeLeft <= 0) {
            finishQuiz();
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, finishQuiz]);

    const handleNext = () => {
        if (selectedOption === null) return;

        const newAnswers = [...answers, selectedOption];
        setAnswers(newAnswers);
        setSelectedOption(null);

        if (currentIndex < shuffledQuestions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            let totalScore = 0;
            newAnswers.forEach((ans, index) => {
                if (ans === shuffledQuestions[index].correctIndex) {
                    totalScore++;
                }
            });
            setScore(totalScore);
            setIsFinished(true);
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleReset = () => {
        setCurrentIndex(0);
        setSelectedOption(null);
        setAnswers([]);
        setTimeLeft(TOTAL_TIME);
        setIsFinished(false);
        setScore(0);
    };

    if (isFinished) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 flex items-center justify-center p-6">
                <Results score={score} total={shuffledQuestions.length} onReset={handleReset} />
            </div>
        );
    }

    const currentQuestion = shuffledQuestions[currentIndex];
    const progress = ((currentIndex + 1) / shuffledQuestions.length) * 100;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white py-8 px-4 sm:px-6 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 0],
                        opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        rotate: [180, 0, 180],
                        opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-500/30 to-cyan-500/30 rounded-full blur-3xl"
                />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-between items-center mb-8 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl"
                >
                    <div className="flex items-center gap-3">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                            <Brain className="w-6 h-6 text-purple-400" />
                        </motion.div>
                        <div>
                            <div className="text-sm text-slate-400 font-medium">Progress</div>
                            <div className="text-lg font-bold">
                                Question {currentIndex + 1} <span className="text-slate-500">/ {shuffledQuestions.length}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Clock className={`w-5 h-5 ${timeLeft < 120 ? 'text-red-400 animate-pulse' : 'text-cyan-400'}`} />
                        <div className={`text-2xl font-mono font-bold ${timeLeft < 120 ? 'text-red-400 animate-pulse' : 'text-white'}`}>
                            {formatTime(timeLeft)}
                        </div>
                    </div>
                </motion.div>

                {/* Progress Bar */}
                <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    className="w-full h-2 bg-white/10 rounded-full mb-12 overflow-hidden backdrop-blur-xl"
                >
                    <motion.div
                        className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full shadow-lg shadow-purple-500/50"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                </motion.div>

                {/* Question Card */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 50, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -50, scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                        className="card min-h-[500px] flex flex-col relative overflow-hidden"
                    >
                        {/* Decorative corner */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-2xl"
                        />

                        <div className="mb-8 relative z-10">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2, type: "spring" }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-6"
                            >
                                <Sparkles className="w-4 h-4 text-yellow-400" />
                                <span className="text-sm font-bold uppercase tracking-widest text-purple-300">
                                    {currentQuestion.type}
                                </span>
                            </motion.div>

                            <motion.h3
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-2xl sm:text-3xl font-bold leading-tight text-white"
                            >
                                {currentQuestion.text}
                            </motion.h3>
                        </div>

                        <div className="space-y-4 flex-grow">
                            {currentQuestion.options.map((option, idx) => (
                                <motion.button
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + idx * 0.1 }}
                                    onClick={() => setSelectedOption(idx)}
                                    whileHover={{ scale: 1.02, x: 8 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 flex items-center group relative overflow-hidden
                    ${selectedOption === idx
                                            ? 'border-purple-500 bg-gradient-to-r from-purple-500/20 to-pink-500/20 shadow-lg shadow-purple-500/50'
                                            : 'border-white/10 bg-white/5 hover:border-purple-500/50 hover:bg-white/10'
                                        }`}
                                >
                                    {/* Animated background on hover */}
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10"
                                        initial={{ x: "-100%" }}
                                        whileHover={{ x: "0%" }}
                                        transition={{ duration: 0.3 }}
                                    />

                                    <div className={`relative z-10 w-7 h-7 rounded-full border-2 flex items-center justify-center mr-4 transition-all
                    ${selectedOption === idx ? 'border-purple-400 bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg' : 'border-slate-500 group-hover:border-purple-400'}`}>
                                        {selectedOption === idx && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                className="w-3 h-3 rounded-full bg-white"
                                            />
                                        )}
                                    </div>

                                    <span className={`font-semibold text-lg relative z-10 ${selectedOption === idx ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                                        {option}
                                    </span>
                                </motion.button>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="mt-10 flex justify-end"
                        >
                            <motion.button
                                onClick={handleNext}
                                disabled={selectedOption === null}
                                whileHover={{ scale: selectedOption !== null ? 1.05 : 1 }}
                                whileTap={{ scale: selectedOption !== null ? 0.95 : 1 }}
                                className={`flex items-center gap-3 px-10 py-4 rounded-2xl font-bold text-lg transition-all shadow-2xl
                  ${selectedOption !== null
                                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-purple-500/50 hover:shadow-purple-500/70'
                                        : 'bg-white/5 text-slate-500 cursor-not-allowed'
                                    }`}
                            >
                                {currentIndex === shuffledQuestions.length - 1 ? 'Finish Test' : 'Next Question'}
                                <ChevronRight className="w-5 h-5" />
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-center text-slate-500 text-sm mt-8 font-medium"
                >
                    💡 Once you proceed, you cannot return to previous questions
                </motion.p>
            </div>
        </div>
    );
};

export default Quiz;
