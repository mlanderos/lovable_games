import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Home } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

const MonthsMenu: React.FC = () => {
    const { startMonthsGame, setGameState } = useGameStore();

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
                Months Adventure!
            </motion.h1>

            <div className="max-w-2xl w-full">
                <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startMonthsGame}
                    className="bg-purple-400 p-12 rounded-3xl shadow-xl text-white flex flex-col items-center justify-center gap-6 hover:shadow-2xl transition-shadow w-full"
                >
                    <div className="bg-white/20 p-6 rounded-full">
                        <Calendar size={64} />
                    </div>
                    <span className="text-4xl font-bold">Order the Months</span>
                    <span className="text-xl opacity-90">Put the months in the right order!</span>
                </motion.button>
            </div>
        </div>
    );
};

export default MonthsMenu;
