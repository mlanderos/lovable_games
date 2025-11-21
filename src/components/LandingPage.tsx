import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, Calendar } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

const LandingPage: React.FC = () => {
    const { setGameState } = useGameStore();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <motion.h1
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-6xl font-black text-primary mb-16 text-center drop-shadow-lg tracking-tight"
            >
                Choose Your Adventure!
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setGameState('MATH_MENU')}
                    className="bg-white p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all flex flex-col items-center gap-6 group"
                >
                    <div className="p-8 bg-blue-100 rounded-full group-hover:bg-blue-200 transition-colors">
                        <Calculator size={64} className="text-blue-500" />
                    </div>
                    <span className="text-4xl font-bold text-gray-800">Math Adventure</span>
                    <span className="text-xl text-gray-500">Add, Subtract, Multiply, Divide!</span>
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setGameState('MONTHS_MENU')}
                    className="bg-white p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all flex flex-col items-center gap-6 group"
                >
                    <div className="p-8 bg-purple-100 rounded-full group-hover:bg-purple-200 transition-colors">
                        <Calendar size={64} className="text-purple-500" />
                    </div>
                    <span className="text-4xl font-bold text-gray-800">Months Adventure</span>
                    <span className="text-xl text-gray-500">Order the months of the year!</span>
                </motion.button>
            </div>
        </div>
    );
};

export default LandingPage;
