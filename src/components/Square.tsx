import React from 'react';
import { PieceSymbol } from 'chess.js';

interface SquareProps {
  piece: { type: PieceSymbol; color: 'w' | 'b' } | null;
  onClick: () => void;
  isLight: boolean;
  isSelected: boolean;
  isPossibleMove: boolean;
}

// Unicode mapping for chess pieces
const getUnicodePiece = (type: PieceSymbol, color: 'w' | 'b'): string | null => {
  const pieces = {
    'w': { 'p': '♙', 'n': '♘', 'b': '♗', 'r': '♖', 'q': '♕', 'k': '♔' },
    'b': { 'p': '♟', 'n': '♞', 'b': '♝', 'r': '♜', 'q': '♛', 'k': '♚' }
  };
  return pieces[color][type] || null;
};

const Square: React.FC<SquareProps> = ({ piece, onClick, isLight, isSelected, isPossibleMove }) => {
  const squareClasses = [
    'square',
    isLight ? 'light' : 'dark',
    isSelected ? 'selected' : '',
    isPossibleMove ? 'possible-move' : '',
  ].filter(Boolean).join(' ');

  const pieceClasses = [
    'piece',
    piece?.color === 'w' ? 'white' : 'black',
  ].filter(Boolean).join(' ');

  return (
    <div className={squareClasses} onClick={onClick}>
      {piece ? <span className={pieceClasses}>{getUnicodePiece(piece.type, piece.color)}</span> : null}
    </div>
  );
};

export default Square;
