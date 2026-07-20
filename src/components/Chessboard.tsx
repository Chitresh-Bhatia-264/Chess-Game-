import React, { useState } from 'react';
import Square from './Square';
import { Chess, Square as ChessSquare, PieceSymbol } from 'chess.js';

interface ChessboardProps {
  game: Chess;
  onMove: (move: { from: ChessSquare; to: ChessSquare; promotion?: PieceSymbol }) => void;
}

const Chessboard: React.FC<ChessboardProps> = ({ game, onMove }) => {
  const board = game.board();
  const [selectedSquare, setSelectedSquare] = useState<ChessSquare | null>(null);
  const [legalMoves, setLegalMoves] = useState<ChessSquare[]>([]);

  const handleSquareClick = (square: ChessSquare) => {
    // If a piece is already selected
    if (selectedSquare) {
      // If the clicked square is a legal move for the selected piece
      if (legalMoves.includes(square)) {
        // Handle promotion if it's a pawn reaching the last rank
        let promotionPiece: PieceSymbol | undefined = undefined;
        const piece = game.get(selectedSquare);
        if (piece?.type === 'p' && ((piece.color === 'w' && square[1] === '8') || (piece.color === 'b' && square[1] === '1'))) {
          // For simplicity, always promote to Queen for now.
          // A real game would prompt the user.
          promotionPiece = 'q';
        }

        onMove({ from: selectedSquare, to: square, promotion: promotionPiece });
        setSelectedSquare(null);
        setLegalMoves([]);
      } else {
        // If clicked square is not a legal move, deselect or select a new piece
        const clickedPiece = game.get(square);
        if (clickedPiece && clickedPiece.color === game.turn()) {
          // Select new piece of current player's turn
          setSelectedSquare(square);
          const moves = game.moves({ square: square, verbose: true }).map(m => m.to);
          setLegalMoves(moves);
        } else {
          // Deselect if clicking on an empty square or opponent's piece
          setSelectedSquare(null);
          setLegalMoves([]);
        }
      }
    } else {
      // No piece selected, try to select one
      const piece = game.get(square);
      if (piece && piece.color === game.turn()) {
        setSelectedSquare(square);
        const moves = game.moves({ square: square, verbose: true }).map(m => m.to);
        setLegalMoves(moves);
      }
    }
  };

  return (
    <div className="board">
      {board.map((row, rowIndex) => (
        <React.Fragment key={rowIndex}>
          {row.map((piece, colIndex) => {
            const squareName = `${String.fromCharCode(97 + colIndex)}${8 - rowIndex}` as ChessSquare;
            const isLight = (rowIndex + colIndex) % 2 === 0;
            const isSelected = selectedSquare === squareName;
            const isPossibleMove = legalMoves.includes(squareName);

            return (
              <Square
                key={squareName}
                piece={piece}
                onClick={() => handleSquareClick(squareName)}
                isLight={isLight}
                isSelected={isSelected}
                isPossibleMove={isPossibleMove}
              />
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Chessboard;
