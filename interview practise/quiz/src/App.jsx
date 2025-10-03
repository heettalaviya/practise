import React, { useState, useEffect } from "react";
import "./App.css"; // optional for styling

// Sample questions (you can load dynamically)
const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris",
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript",
  },
  {
    question: "Who is the founder of Microsoft?",
    options: ["Steve Jobs", "Bill Gates", "Elon Musk", "Mark Zuckerberg"],
    answer: "Bill Gates",
  },
];

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQn, setCurrentQn] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [showResult, setShowResult] = useState(false);

  // Timer effect
  useEffect(() => {
    if (quizStarted && !showResult) {
      if (timeLeft === 0) {
        handleNext(); // auto move when time ends
      }
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, quizStarted, showResult]);

  const handleOptionClick = (option) => {
    if (selected) return; // prevent multiple selection
    setSelected(option);
    if (option === quizData[currentQn].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQn + 1 < quizData.length) {
      setCurrentQn(currentQn + 1);
      setSelected(null);
      setTimeLeft(15);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setQuizStarted(false);
    setCurrentQn(0);
    setScore(0);
    setSelected(null);
    setTimeLeft(15);
    setShowResult(false);
  };

  if (!quizStarted) {
    return (
      <div className="welcome-screen">
        <h1>Welcome to the Quiz App</h1>
        <p>You have 15 seconds per question</p>
        <button onClick={() => setQuizStarted(true)}>Start Quiz</button>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="result-screen">
        <h2>Quiz Completed </h2>
        <p>
          You scored {score} out of {quizData.length}
        </p>
        <button onClick={handleRestart}>Restart Quiz</button>
      </div>
    );
  }

  return (
    <div className="quiz-screen">
      <div className="header">
        <h3>
          Question {currentQn + 1} / {quizData.length}
        </h3>
        <h3>Time Left: {timeLeft}s</h3>
      </div>
      <h2>{quizData[currentQn].question}</h2>
      <div className="options">
        {quizData[currentQn].options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleOptionClick(option)}
            className={
              selected
                ? option === quizData[currentQn].answer
                  ? "correct"
                  : option === selected
                  ? "wrong"
                  : ""
                : ""
            }
            disabled={!!selected}
          >
            {option}
          </button>
        ))}
      </div>
      <button className="next-btn" onClick={handleNext} disabled={!selected && timeLeft > 0}>
        Next
      </button>
    </div>
  );
}

export default App;
