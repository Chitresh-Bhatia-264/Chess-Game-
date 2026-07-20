import React, { useState, useEffect } from 'react';
import Chessboard from './components/Chessboard';
import Controls from './components/Controls';
import StatusBar from './components/StatusBar';
import { Chess } from 'chess.js';

function App() {
  const [game, setGame] = useState(new Chess());
  const [fenHistory, setFenHistory] = useState([new Chess().fen()]);
  const [currentFenIndex, setCurrentFenIndex] = useState(0);

  // Load game from localStorage on initial mount
  useEffect(() => {
    const savedGame = localStorage.getItem('chessGame');
    if (savedGame) {
      try {
        const { fen, history, currentIndex } = JSON.parse(savedGame);
        const loadedGame = new Chess(fen);
        setGame(loadedGame);
        setFenHistory(history);
        setCurrentFenIndex(currentIndex);
      } catch (error) {
        console.error("Failed to parse or load game from localStorage:", error);
        // Fallback to a new game if loading from localStorage fails
        const newGame = new Chess();
        setGame(newGame);
        setFenHistory([newGame.fen()]);
        setCurrentFenIndex(0);
      }
    } else {
      // If no saved game, initialize a new one
      const newGame = new Chess();
      setGame(newGame);
      setFenHistory([newGame.fen()]);
      setCurrentFenIndex(0);
    }
  }, []); // Empty dependency array ensures this runs only once on mount

  // Save game to localStorage whenever game state or history changes
  useEffect(() => {
    localStorage.setItem('chessGame', JSON.stringify({
      fen: game.fen(),
      history: fenHistory,
      currentIndex: currentFenIndex
    }));
  }, [game, fenHistory, currentFenIndex]);

  const handleMove = (move) => {
    // Create a temporary game instance to test the move
    const tempGame = new Chess(game.fen());
    if (tempGame.move(move)) {
      setGame(tempGame); // Update the main game state

      const newFen = tempGame.fen();
      // If we were in the middle of history (after an undo), truncate and add new move
      const newFenHistory = fenHistory.slice(0, currentFenIndex + 1);
      setFenHistory([...newFenHistory, newFen]);
      setCurrentFenIndex(newFenHistory.length);
    }
  };

  const handleUndo = () => {
    if (currentFenIndex > 0) {
      const newIndex = currentFenIndex - 1;
      setCurrentFenIndex(newIndex);
      const previousFen = fenHistory[newIndex];
      setGame(new Chess(previousFen)); // Recreate game from previous FEN
    }
  };

  const handleRedo = () => {
    if (currentFenIndex < fenHistory.length - 1) {
      const newIndex = currentFenIndex + 1;
      setCurrentFenIndex(newIndex);
      const nextFen = fenHistory[newIndex];
      setGame(new Chess(nextFen)); // Recreate game from next FEN
    }
  };

  const handleNewGame = () => {
    const newGame = new Chess();
    setGame(newGame);
    setFenHistory([newGame.fen()]);
    setCurrentFenIndex(0);
  };

  return (
    <div className="container mx-auto p-4">
      <StatusBar game={game} />
      <Chessboard game={game} onMove={handleMove} />
      <Controls
        onNewGame={handleNewGame}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={currentFenIndex > 0}
        canRedo={currentFenIndex < fenHistory.length - 1}
      />
    </div>
  );
}

export default App;
