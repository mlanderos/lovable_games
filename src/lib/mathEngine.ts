export type Operation = 'add' | 'sub' | 'mul' | 'div';

export interface Problem {
    id: string;
    operation: Operation;
    num1: number;
    num2: number;
    answer: number;
}

export const generateProblem = (operation: Operation): Problem => {
    let num1 = 0;
    let num2 = 0;
    let answer = 0;

    switch (operation) {
        case 'add':
            // 1-2 digit addition (1-99)
            num1 = Math.floor(Math.random() * 99) + 1;
            num2 = Math.floor(Math.random() * 99) + 1;
            answer = num1 + num2;
            break;
        case 'sub':
            // 1-2 digit subtraction (1-99)
            num1 = Math.floor(Math.random() * 99) + 1;
            num2 = Math.floor(Math.random() * num1); // Ensure num2 <= num1
            answer = num1 - num2;
            break;
        case 'mul':
            // 1-digit multiplication (1-9) to keep it simple 1-2 digit results mostly
            num1 = Math.floor(Math.random() * 9) + 1;
            num2 = Math.floor(Math.random() * 9) + 1;
            answer = num1 * num2;
            break;
        case 'div':
            // Division with 2-digit dividend max (keeps it simple)
            num2 = Math.floor(Math.random() * 8) + 2; // Divisor 2-9
            answer = Math.floor(Math.random() * 9) + 1; // Quotient 1-9
            num1 = num2 * answer; // Max 81
            break;
    }

    return {
        id: Math.random().toString(36).substr(2, 9),
        operation,
        num1,
        num2,
        answer,
    };
};

export const generateQuiz = (operation: Operation, count: number = 10): Problem[] => {
    return Array.from({ length: count }, () => generateProblem(operation));
};

export const checkAnswer = (problem: Problem, userAnswer: number): boolean => {
    return problem.answer === userAnswer;
};

export const getExplanation = (problem: Problem): string => {
    const { num1, num2, operation, answer } = problem;
    switch (operation) {
        case 'add':
            return `To solve ${num1} + ${num2}, we add the numbers together. Start with the ones place, then tens, then hundreds. ${num1} plus ${num2} equals ${answer}.`;
        case 'sub':
            return `To solve ${num1} - ${num2}, we subtract ${num2} from ${num1}. Start from the ones place. If the top number is smaller, borrow from the next place. The result is ${answer}.`;
        case 'mul':
            return `To solve ${num1} × ${num2}, we multiply the numbers. Think of it as ${num1} groups of ${num2}. The product is ${answer}.`;
        case 'div':
            return `To solve ${num1} ÷ ${num2}, we want to find how many times ${num2} fits into ${num1}. Since ${num2} × ${answer} = ${num1}, the answer is ${answer}.`;
        default:
            return '';
    }
};
