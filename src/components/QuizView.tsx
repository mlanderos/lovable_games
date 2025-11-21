import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import confetti from 'canvas-confetti';

const QuizView: React.FC = () => {
    const { problems, currentProblemIndex, submitAnswer, nextProblem, resetGame } = useGameStore();
    const problem = problems[currentProblemIndex];
    const [input, setInput] = useState('');
    const [showFeedback, setShowFeedback] = useState<'correct' | 'incorrect' | null>(null);

    // Reset state when problem changes
    useEffect(() => {
        setInput('');
        setShowFeedback(null);
    }, [currentProblemIndex]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input) return;

        const answer = parseInt(input);
        const isCorrect = answer === problem.answer;

        submitAnswer(problem.id, answer);
        setShowFeedback(isCorrect ? 'correct' : 'incorrect');

        if (isCorrect) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#FF6B6B', '#4ECDC4', '#FFE66D']
            });
        }

        setTimeout(() => {
            nextProblem();
        }, 1500);
    };

    const getOperationSymbol = (op: string) => {
        switch (op) {
            case 'add': return '+';
            case 'sub': return '-';
            case 'mul': return '×';
            case 'div': return '÷';
            default: return '';
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 max-w-2xl mx-auto relative">
            <button
                onClick={resetGame}
                className="absolute bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-full font-bold text-xl shadow-lg hover:bg-red-600 hover:scale-105 transition-all flex items-center gap-2 z-10"
                title="Exit Quiz"
            >
                <LogOut size={24} />
                Exit
            </button>

            <div className="w-full bg-gray-200 rounded-full h-4 mb-8 mt-12">
                <div
                    className="bg-secondary h-4 rounded-full transition-all duration-500"
                    style={{ width: `${((currentProblemIndex) / 10) * 100}%` }}
                />
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={problem.id}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                    className="bg-white p-12 rounded-3xl shadow-xl w-full text-center relative overflow-hidden"
                >
                    {showFeedback && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className={`absolute inset-0 flex items-center justify-center text-6xl font-bold text-white ${showFeedback === 'correct' ? 'bg-green-400/90' : 'bg-red-400/90'
                                }`}
                        >
                            {showFeedback === 'correct' ? 'Awesome!' : 'Nice Try!'}
                        </motion.div>
                    )}

                    <div className="text-8xl font-bold text-gray-800 mb-8 font-mono">
                        {problem.num1} {getOperationSymbol(problem.operation)} {problem.num2}
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-6">
                        <input
                            type="number"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="w-full text-center text-6xl p-4 rounded-2xl border-4 border-gray-200 focus:border-secondary outline-none transition-colors font-mono"
                            placeholder="?"
                            autoFocus
                            disabled={showFeedback !== null}
                        />
                        <button
                            type="submit"
                            disabled={!input || showFeedback !== null}
                            className="bg-primary text-white text-2xl font-bold py-4 px-12 rounded-xl shadow-lg hover:bg-red-500 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Check Answer
                        </button>
                    </form>
                </motion.div>
            </AnimatePresence>

            <div className="mt-8 text-xl text-gray-500 font-bold">
                Question {currentProblemIndex + 1} of 10
            </div>
        </div>
    );
};

export default QuizView;
