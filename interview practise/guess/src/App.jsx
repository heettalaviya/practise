import React, { useState, useEffect } from "react";

function NumberGuessingGame() {
  const [targetNumber, setTargetNumber] = useState(null);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [previousGuesses, setPreviousGuesses] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  // Generate a random number at the start or when resetting
  useEffect(() => {
    resetGame();
  }, []);

  const handleGuess = () => {
    if (gameOver) return;

    const userGuess = parseInt(guess);

    // Input validation
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
      setFeedback("Please enter a valid number between 1 and 100.");
      return;
    }

    setAttempts(attempts + 1);
    setPreviousGuesses([...previousGuesses, userGuess]);

    if (userGuess === targetNumber) {
      setFeedback(`Congratulations! You guessed it in ${attempts + 1} attempts.`);
      setGameOver(true);
    } else if (userGuess < targetNumber) {
      setFeedback("Too low! Try a higher number.");
    } else {
      setFeedback("Too high! Try a lower number.");
    }

    setGuess(""); // clear input
  };

  const resetGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setFeedback("");
    setAttempts(0);
    setPreviousGuesses([]);
    setGameOver(false);
  };

  return (
    <div style={styles.container}>
      <h1>Number Guessing Game</h1>
      <p>Guess a number between 1 and 100</p>

      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        disabled={gameOver}
        style={styles.input}
      />
      <button onClick={handleGuess} disabled={gameOver} style={styles.button}>
        Submit Guess
      </button>

      <p>{feedback}</p>
      <p>Attempts: {attempts}</p>
      <p>Previous Guesses: {previousGuesses.join(", ")}</p>

      {gameOver && (
        <button onClick={resetGame} style={styles.resetButton}>
          Restart Game
        </button>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif",
  },
  input: {
    padding: "8px",
    marginRight: "10px",
  },
  button: {
    padding: "8px 15px",
    cursor: "pointer",
  },
  resetButton: {
    marginTop: "15px",
    padding: "8px 15px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default NumberGuessingGame;
