import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, RotateCcw } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import confetti from 'canvas-confetti';
import { playClappingSound } from '../lib/sounds';

const MonthsGame: React.FC = () => {
    const { monthSlots, availableMonths, setGameState, startMonthsGame } = useGameStore();
    const [slots, setSlots] = useState<(string | null)[]>(monthSlots);
    const [available, setAvailable] = useState<string[]>(availableMonths);
    const [wrongSlots, setWrongSlots] = useState<number[]>([]);
    const [showSuccess, setShowSuccess] = useState(false);
    const [draggedMonth, setDraggedMonth] = useState<string | null>(null);
    const [draggedFromSlot, setDraggedFromSlot] = useState<number | null>(null);

    const MONTHS = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const MONTH_COLORS: Record<string, string> = {
        'January': 'bg-blue-400',
        'February': 'bg-pink-400',
        'March': 'bg-green-400',
        'April': 'bg-yellow-400',
        'May': 'bg-purple-400',
        'June': 'bg-orange-400',
        'July': 'bg-red-400',
        'August': 'bg-teal-400',
        'September': 'bg-indigo-400',
        'October': 'bg-amber-400',
        'November': 'bg-cyan-400',
        'December': 'bg-violet-400'
    };

    const handleStartOver = () => {
        startMonthsGame();
        setSlots(Array(12).fill(null));
        setAvailable([...MONTHS].sort(() => Math.random() - 0.5));
        setWrongSlots([]);
        setShowSuccess(false);
    };

    const handleDragStart = (month: string, fromSlot?: number) => {
        setDraggedMonth(month);
        if (fromSlot !== undefined) {
            setDraggedFromSlot(fromSlot);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDropOnSlot = (slotIndex: number) => {
        if (!draggedMonth) return;

        const newSlots = [...slots];
        const newAvailable = [...available];

        // If dragging from another slot
        if (draggedFromSlot !== null) {
            newSlots[draggedFromSlot] = null;
        } else {
            // Remove from available
            const index = newAvailable.indexOf(draggedMonth);
            if (index > -1) {
                newAvailable.splice(index, 1);
            }
        }

        // If target slot has a month, return it to available
        if (newSlots[slotIndex]) {
            newAvailable.push(newSlots[slotIndex]!);
        }

        // Place month in slot
        newSlots[slotIndex] = draggedMonth;

        setSlots(newSlots);
        setAvailable(newAvailable);
        setDraggedMonth(null);
        setDraggedFromSlot(null);
        setWrongSlots([]);
    };

    const handleDropOnPool = () => {
        if (!draggedMonth || draggedFromSlot === null) return;

        const newSlots = [...slots];
        const newAvailable = [...available];

        // Remove from slot
        newSlots[draggedFromSlot] = null;
        // Add to available
        newAvailable.push(draggedMonth);

        setSlots(newSlots);
        setAvailable(newAvailable);
        setDraggedMonth(null);
        setDraggedFromSlot(null);
        setWrongSlots([]);
    };

    const handleCheckAnswer = () => {
        // Check if all slots are filled
        if (slots.some(slot => slot === null)) {
            return;
        }

        const isCorrect = slots.every((month, index) => month === MONTHS[index]);

        if (isCorrect) {
            setShowSuccess(true);

            // Play clapping sound
            playClappingSound();

            // Show confetti
            confetti({
                particleCount: 150,
                spread: 100,
                origin: { y: 0.6 },
                colors: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#A78BFA']
            });

            setTimeout(() => {
                setGameState('MONTHS_MENU');
                setShowSuccess(false);
            }, 3000);
        } else {
            const wrong = slots
                .map((month, index) => (month !== MONTHS[index] ? index : -1))
                .filter(index => index !== -1);

            setWrongSlots(wrong);
        }
    };

    const allFilled = slots.every(slot => slot !== null);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 max-w-6xl mx-auto relative">
            <button
                onClick={handleStartOver}
                className="absolute bottom-4 left-4 bg-blue-500 text-white px-6 py-3 rounded-full font-bold text-xl shadow-lg hover:bg-blue-600 hover:scale-105 transition-all flex items-center gap-2 z-10"
                title="Start Over"
            >
                <RotateCcw size={24} />
                Start Over
            </button>

            <button
                onClick={() => setGameState('MONTHS_MENU')}
                className="absolute bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-full font-bold text-xl shadow-lg hover:bg-red-600 hover:scale-105 transition-all flex items-center gap-2 z-10"
                title="Exit Game"
            >
                <LogOut size={24} />
                Exit
            </button>

            <motion.h1
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-5xl font-black text-primary mb-4 text-center drop-shadow-lg"
            >
                Order the Months!
            </motion.h1>

            <p className="text-lg text-gray-600 mb-8 text-center">
                Drag months to the numbered slots or click to place them
            </p>

            {/* Slots Grid */}
            <div className="grid grid-cols-3 md:grid-cols-4 gap-4 mb-8 w-full">
                {slots.map((month, index) => (
                    <motion.div
                        key={index}
                        animate={wrongSlots.includes(index) ? {
                            x: [0, -10, 10, -10, 10, 0],
                            backgroundColor: ['#ffffff', '#fca5a5', '#ffffff']
                        } : {}}
                        transition={{ duration: 0.5 }}
                        onDragOver={handleDragOver}
                        onDrop={() => handleDropOnSlot(index)}
                        className={`
              bg-white p-4 rounded-2xl shadow-lg border-4 
              ${month ? 'border-blue-300' : 'border-dashed border-gray-300'}
              ${wrongSlots.includes(index) ? 'border-red-400' : ''}
              min-h-[100px] flex flex-col items-center justify-center transition-all
            `}
                    >
                        <div className="text-sm font-bold text-gray-400 mb-1">{index + 1}</div>
                        {month ? (
                            <div
                                draggable
                                onDragStart={() => handleDragStart(month, index)}
                                className={`${MONTH_COLORS[month]} text-white px-3 py-2 rounded-lg text-lg font-bold text-center cursor-move hover:scale-105 transition-transform shadow-md`}
                            >
                                {month}
                            </div>
                        ) : (
                            <div className="text-gray-300 text-2xl">?</div>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Check Answer Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCheckAnswer}
                disabled={!allFilled}
                className={`
          mb-8 px-8 py-4 rounded-2xl font-bold text-2xl shadow-xl transition-all
          ${allFilled
                        ? 'bg-green-500 text-white hover:bg-green-600 cursor-pointer'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
        `}
            >
                Check Answer
            </motion.button>

            {/* Available Months Pool */}
            <div
                className="w-full"
                onDragOver={handleDragOver}
                onDrop={handleDropOnPool}
            >
                <h2 className="text-2xl font-bold text-gray-700 mb-4 text-center">Available Months</h2>
                <div className="flex flex-wrap gap-3 justify-center min-h-[60px] p-4 bg-white/50 rounded-2xl">
                    <AnimatePresence>
                        {available.map((month) => (
                            <motion.div
                                key={month}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                draggable
                                onDragStart={() => handleDragStart(month)}
                                className={`${MONTH_COLORS[month]} text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:brightness-110 transition-all cursor-move hover:scale-105`}
                            >
                                {month}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Success Overlay */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-green-400/90 flex items-center justify-center z-50"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="text-white text-8xl font-black"
                        >
                            Perfect! 🎉
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MonthsGame;
