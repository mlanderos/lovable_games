import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Home } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { getExplanation } from '../lib/mathEngine';
import type { Problem } from '../lib/mathEngine';

const ResultsView: React.FC = () => {
    const { score, problems, userAnswers, resetGame } = useGameStore();
    const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);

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
        <div className="flex flex-col items-center justify-center min-h-screen p-4 max-w-4xl mx-auto">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center mb-8"
            >
                <h2 className="text-5xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
                <div className="text-3xl font-bold text-secondary">
                    You got {score} out of 10 correct!
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                <div className="bg-white rounded-3xl shadow-xl p-6 overflow-hidden">
                    <h3 className="text-2xl font-bold text-gray-700 mb-4">Review Your Answers</h3>
                    <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                        {problems.map((problem, index) => {
                            const isCorrect = userAnswers[problem.id] === problem.answer;
                            return (
                                <motion.button
                                    key={problem.id}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    onClick={() => setSelectedProblem(problem)}
                                    className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${selectedProblem?.id === problem.id
                                        ? 'border-primary bg-primary/5'
                                        : 'border-gray-100 hover:border-gray-300'
                                        }`}
                                >
                                    <div className="flex items-center space-x-4">
                                        <div className={`p-2 rounded-full ${isCorrect ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'}`}>
                                            {isCorrect ? <Check size={20} /> : <X size={20} />}
                                        </div>
                                        <span className="text-xl font-mono font-bold text-gray-600">
                                            {problem.num1} {getOperationSymbol(problem.operation)} {problem.num2}
                                        </span>
                                    </div>
                                    <span className={`font-bold text-lg ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
                                        {userAnswers[problem.id]}
                                    </span>
                                </motion.button>
                            );
                        })}
                    </div>
                </div>

                <div className="bg-white rounded-3xl shadow-xl p-6 flex flex-col">
                    <h3 className="text-2xl font-bold text-gray-700 mb-4">Explanation</h3>
                    {selectedProblem ? (
                        <motion.div
                            key={selectedProblem.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex-1 flex flex-col"
                        >
                            <div className="text-4xl font-mono font-bold text-center text-gray-800 mb-6 p-4 bg-gray-50 rounded-xl">
                                {selectedProblem.num1} {getOperationSymbol(selectedProblem.operation)} {selectedProblem.num2} = {selectedProblem.answer}
                            </div>

                            <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-400 mb-6">
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    {getExplanation(selectedProblem)}
                                </p>
                            </div>

                            <div className="mt-auto space-y-2">
                                <div className="flex justify-between text-gray-500">
                                    <span>Your Answer:</span>
                                    <span className={`font-bold ${userAnswers[selectedProblem.id] === selectedProblem.answer ? 'text-green-500' : 'text-red-500'}`}>
                                        {userAnswers[selectedProblem.id]}
                                    </span>
                                </div>
                                <div className="flex justify-between text-gray-500">
                                    <span>Correct Answer:</span>
                                    <span className="font-bold text-green-500">{selectedProblem.answer}</span>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-gray-400 text-center p-8">
                            Select a problem from the list to see how to solve it!
                        </div>
                    )}
                </div>
            </div>

            <div className="flex gap-4 mt-8">
                <button
                    onClick={resetGame}
                    className="bg-secondary text-white text-xl font-bold py-3 px-8 rounded-xl shadow-lg hover:bg-teal-500 transition-all flex items-center space-x-2"
                >
                    <Home size={24} />
                    <span>Main Menu</span>
                </button>
            </div>
        </div>
    );
};

export default ResultsView;
