import { useState } from 'react';
import './App.css';

type Choice = 'rock' | 'paper' | 'scissors';
type Result = 'win' | 'lose' | 'tie';

function App() {
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [score, setScore] = useState({ player: 0, computer: 0 });

  const choices: Choice[] = ['rock', 'paper', 'scissors'];

  const getRandomChoice = (): Choice => {
    return choices[Math.floor(Math.random() * choices.length)];
  };

  const getResult = (player: Choice, computer: Choice): Result => {
    if (player === computer) return 'tie';
    
    if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'paper' && computer === 'rock') ||
      (player === 'scissors' && computer === 'paper')
    ) {
      return 'win';
    }
    
    return 'lose';
  };

  const playGame = (choice: Choice) => {
    const computer = getRandomChoice();
    const gameResult = getResult(choice, computer);
    
    setPlayerChoice(choice);
    setComputerChoice(computer);
    setResult(gameResult);
    
    if (gameResult === 'win') {
      setScore(prev => ({ ...prev, player: prev.player + 1 }));
    } else if (gameResult === 'lose') {
      setScore(prev => ({ ...prev, computer: prev.computer + 1 }));
    }
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
    setScore({ player: 0, computer: 0 });
  };

  const getEmoji = (choice: Choice) => {
    switch (choice) {
      case 'rock': return '🪨';
      case 'paper': return '📄';
      case 'scissors': return '✂️';
    }
  };

  const getResultMessage = () => {
    if (!result) return '';
    switch (result) {
      case 'win': return 'You Win! 🎉';
      case 'lose': return 'You Lose! 😔';
      case 'tie': return "It's a Tie! 🤝";
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Rock Paper Scissors</h1>
        
        <div className="score">
          <div>Player: {score.player}</div>
          <div>Computer: {score.computer}</div>
        </div>

        <div className="choices">
          {choices.map(choice => (
            <button
              key={choice}
              className="choice-button"
              onClick={() => playGame(choice)}
            >
              {getEmoji(choice)}
              <br />
              {choice.charAt(0).toUpperCase() + choice.slice(1)}
            </button>
          ))}
        </div>

        {result && (
          <div className="result">
            <div className="choices-display">
              <div>
                <div>You chose:</div>
                <div className="choice-large">{getEmoji(playerChoice!)}</div>
              </div>
              <div className="vs">VS</div>
              <div>
                <div>Computer chose:</div>
                <div className="choice-large">{getEmoji(computerChoice!)}</div>
              </div>
            </div>
            <div className="result-message">{getResultMessage()}</div>
          </div>
        )}

        <button className="reset-button" onClick={resetGame}>
          Reset Game
        </button>
      </header>
    </div>
  );
}

export default App;
