import { create } from 'zustand';
import { generateQuiz } from '../lib/mathEngine';
import type { Problem, Operation } from '../lib/mathEngine';

type GameState = 'LANDING' | 'MATH_MENU' | 'MONTHS_MENU' | 'QUIZ' | 'RESULTS' | 'REVIEW' | 'MONTHS_GAME';

interface GameStore {
    gameState: GameState;
    operation: Operation | null;
    problems: Problem[];
    currentProblemIndex: number;
    userAnswers: Record<string, number>;
    score: number;

    // Months Game State
    monthSlots: (string | null)[];
    availableMonths: string[];

    setGameState: (state: GameState) => void;
    startQuiz: (operation: Operation) => void;
    submitAnswer: (problemId: string, answer: number) => void;
    nextProblem: () => void;
    resetGame: () => void;

    // Months Game Actions
    startMonthsGame: () => void;
    placeMonth: (month: string) => void;
    removeMonth: (index: number) => void;
    checkMonthsOrder: () => boolean;
}

const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

export const useGameStore = create<GameStore>((set, get) => ({
    gameState: 'LANDING',
    operation: null,
    problems: [],
    currentProblemIndex: 0,
    userAnswers: {},
    score: 0,

    monthSlots: Array(12).fill(null),
    availableMonths: [],

    setGameState: (state) => set({ gameState: state }),

    startQuiz: (operation) => {
        const problems = generateQuiz(operation);
        set({
            gameState: 'QUIZ',
            operation,
            problems,
            currentProblemIndex: 0,
            userAnswers: {},
            score: 0,
        });
    },

    submitAnswer: (problemId, answer) => {
        const { problems, userAnswers } = get();
        const problem = problems.find((p) => p.id === problemId);
        if (!problem) return;

        const isCorrect = problem.answer === answer;

        set({
            userAnswers: { ...userAnswers, [problemId]: answer },
            score: isCorrect ? get().score + 1 : get().score,
        });
    },

    nextProblem: () => {
        const { currentProblemIndex, problems } = get();
        if (currentProblemIndex < problems.length - 1) {
            set({ currentProblemIndex: currentProblemIndex + 1 });
        } else {
            set({ gameState: 'RESULTS' });
        }
    },

    resetGame: () => {
        set({
            gameState: 'LANDING',
            operation: null,
            problems: [],
            currentProblemIndex: 0,
            userAnswers: {},
            score: 0,
            monthSlots: Array(12).fill(null),
            availableMonths: [],
        });
    },

    startMonthsGame: () => {
        // Shuffle months
        const shuffled = [...MONTHS].sort(() => Math.random() - 0.5);
        set({
            gameState: 'MONTHS_GAME',
            monthSlots: Array(12).fill(null),
            availableMonths: shuffled,
        });
    },

    placeMonth: (month) => {
        const { monthSlots, availableMonths } = get();
        const firstEmptyIndex = monthSlots.findIndex(slot => slot === null);

        if (firstEmptyIndex !== -1) {
            const newSlots = [...monthSlots];
            newSlots[firstEmptyIndex] = month;

            set({
                monthSlots: newSlots,
                availableMonths: availableMonths.filter(m => m !== month),
            });
        }
    },

    removeMonth: (index) => {
        const { monthSlots, availableMonths } = get();
        const monthToRemove = monthSlots[index];

        if (monthToRemove) {
            const newSlots = [...monthSlots];
            newSlots[index] = null;

            set({
                monthSlots: newSlots,
                availableMonths: [...availableMonths, monthToRemove],
            });
        }
    },

    checkMonthsOrder: () => {
        const { monthSlots } = get();
        // Check if all slots are filled and match the correct order
        return monthSlots.every((month, index) => month === MONTHS[index]);
    },
}));
