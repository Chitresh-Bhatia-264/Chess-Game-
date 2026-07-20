import React from 'react';

interface ControlsProps {
  onNewGame: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const Controls: React.FC<ControlsProps> = ({ onNewGame, onUndo, onRedo, canUndo, canRedo }) => {
  return (
    <div className="controls">
      <button onClick={onNewGame}>New Game</button>
      <button onClick={onUndo} disabled={!canUndo}>Undo</button>
      <button onClick={onRedo} disabled={!canRedo}>Redo</button>
    </div>
  );
};

export default Controls;
