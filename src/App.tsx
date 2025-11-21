import { useGameStore } from './store/useGameStore';
import LandingPage from './components/LandingPage';
import MathMenu from './components/MathMenu';
import MonthsMenu from './components/MonthsMenu';
import MonthsGame from './components/MonthsGame';
import QuizView from './components/QuizView';
import ResultsView from './components/ResultsView';

function App() {
  const { gameState } = useGameStore();

  return (
    <>
      {gameState === 'LANDING' && <LandingPage />}
      {gameState === 'MATH_MENU' && <MathMenu />}
      {gameState === 'MONTHS_MENU' && <MonthsMenu />}
      {gameState === 'QUIZ' && <QuizView />}
      {(gameState === 'RESULTS' || gameState === 'REVIEW') && <ResultsView />}
      {gameState === 'MONTHS_GAME' && <MonthsGame />}
    </>
  );
}

export default App;
