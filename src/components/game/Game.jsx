import './game.css';
import { useState } from 'react';

const arr = [null, null, null, null, null, null, null, null, null];

function Game() {
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([arr]);
  const [currentStep, setCurrentStep] = useState(0);

  const currentPlayer = currentStep % 2 === 0 ? 'X' : 'O';

  const handleClick = (index) => {
    const nextBoard = [...history[currentStep]];

    if (nextBoard[index] !== null || winner !== null) {
      return;
    }

    nextBoard[index] = currentPlayer;

    const currentHistory = history.slice(0, currentStep + 1);
    const nextHistory = [...currentHistory, nextBoard];

    setHistory(nextHistory);
    setCurrentStep(nextHistory.length - 1);

    setWinner(calculateWinner(nextBoard));
  };

  const calculateWinner = (cells) => {
    const arr = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < arr.length; i++) {
      if (
        cells[arr[i][0]] !== null &&
        cells[arr[i][0]] === cells[arr[i][1]] &&
        cells[arr[i][1]] === cells[arr[i][2]]
      ) {
        return cells[arr[i][0]];
      }
    }
    return null;
  };

  const handleStepClick = (index) => {
    setCurrentStep(index);
    setWinner(calculateWinner(history[index]));
  };

  return (
    <>
      {winner ? `Winner: ${winner}` : `Next player: ${currentPlayer}`}
      <div className="board">
        {history[currentStep].map((item, index) => (
          <div onClick={() => handleClick(index)} className="cell" key={index}>
            {item}
          </div>
        ))}
      </div>

      <ol>
        {history.map((item, index) => (
          <li key={index}>
            <button onClick={() => handleStepClick(index)}>
              {index === 0 ? 'Go to game start' : `Go to move #${index}`}
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}

export default Game;
