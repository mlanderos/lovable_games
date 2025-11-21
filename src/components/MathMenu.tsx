import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, X, Divide, Home } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import type { Operation } from '../lib/mathEngine';

const MathMenu: React.FC = () => {
    const { startQuiz, setGameState } = useGameStore();

    const operations: { id: Operation; label: string; color: string; icon: React.ReactNode }[] = [
        { id: 'add', label: 'Addition', color: 'bg-red-400', icon: <Plus size={48} /> },
        { id: 'sub', label: 'Subtraction', color: 'bg-blue-400', icon: <Minus size={48} /> },
        { id: 'mul', label: 'Multiplication', color: 'bg-green-400', icon: <X size={48} /> },
        { id: 'div', label: 'Division', color: 'bg-yellow-400', icon: <Divide size={48} /> },
    ];

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 relative">
            <button
                onClick={() => setGameState('LANDING')}
                className="absolute top-4 left-4 p-3 bg-white rounded-full shadow-md text-gray-500 hover:text-primary hover:bg-blue-50 transition-all"
                title="Home"
            >
                <Home size={32} />
            </button>

            <motion.h1
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 100 }}
                className="text-6xl font-black text-primary mb-12 text-center drop-shadow-lg tracking-tight"
            >
                Math Adventure!
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
                {operations.map((op, index) => (
                    <motion.button
                        key={op.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => startQuiz(op.id)}
                        className={`${op.color} p-8 rounded-3xl shadow-xl text-white flex flex-col items-center justify-center gap-4 hover:shadow-2xl transition-shadow`}
                    >
                        <div className="bg-white/20 p-4 rounded-full">
                            {op.icon}
                        </div>
                        <span className="text-3xl font-bold">{op.label}</span>
                    </motion.button>
                ))}
            </div>
        </div>
    );
};

export default MathMenu;
