import React from 'react';
import { Chess } from 'chess.js';

interface StatusBarProps {
  game: Chess;
}

const StatusBar: React.FC<StatusBarProps> = ({ game }) => {
  // Defensive check to ensure game is a valid Chess instance before calling methods
  if (!game || typeof game.turn !== 'function' || typeof game.in_checkmate !== 'function') {
    console.error("StatusBar received an invalid game object:", game);
    return <div className="status-bar"><p>Loading game status...</p></div>;
  }

  const turn = game.turn() === 'w' ? 'White' : 'Black';
  let statusMessage = `Turn: ${turn}`;

  if (game.in_checkmate()) {
    statusMessage = `Checkmate! ${turn === 'White' ? 'Black' : 'White'} wins!`;
  } else if (game.in_draw()) {
    statusMessage = 'Draw!';
  } else if (game.in_stalemate()) {
    statusMessage = 'Stalemate!';
  } else if (game.in_threefold_repetition()) {
    statusMessage = 'Draw by Threefold Repetition!';
  } else if (game.in_fifty_move_draw()) {
    statusMessage = 'Draw by Fifty-move Rule!';
  } else if (game.in_check()) {
    statusMessage = `${turn} is in Check!`;
  }

  return (
    <div className="status-bar">
      <p>{statusMessage}</p>
    </div>
  );
};

export default StatusBar;
