import React from "react";
import { useState, useEffect } from "react";
import DifficultySelector from "./DifficultySelector";
import GuessInput from "./GuessInput";
import GuessHistory from "./GuessHistory";
import GameStatus from "./GameStatus";

const DIFFICULTY_MAP = {
  easy: 50,
  medium: 100,
  hard: 200,
};
function GuessingGame () {
    const [difficulty, setDifficulty] = useState("easy");
  const [secretNumber, setSecretNumber] = useState(1);
  const [guess, setGuess] = useState("");
  const [history, setHistory] = useState([]);
  const [remaining, setRemaining] = useState(10);
  const [status, setStatus] = useState("playing");
  const [hint, setHint] = useState("");
  useEffect(() => {
    resetGame();
  }, [difficulty]);
  const resetGame = () => {
    const max = DIFFICULTY_MAP[difficulty];
    setSecretNumber(Math.floor(Math.random() * max) + 1);
    setGuess("");
    setHistory([]);
    setRemaining(10);
    setStatus("playing");
    setHint("");
  };

  const handleGuess = () => {
    if (status !== "playing") return;

    const num = Number(guess);
    if (!num) return;

    const diff = Math.abs(secretNumber - num);
    const max = DIFFICULTY_MAP[difficulty];
    const percentDiff = diff / max;

    const color = percentDiff <= 0.3 ? "green" : "red";

    setHistory([...history, { value: num, color }]);

    if (num === secretNumber) {
      setStatus("win");
      setHint("Bạn đã đoán đúng!");
      return;
    }

    const newRemaining = remaining - 1;
    setRemaining(newRemaining);

    setHint(num > secretNumber ? "Số quá lớn" : "Số quá nhỏ");

    if (newRemaining === 0) {
      setStatus("lose");
      setHint(`Bạn thua! Số đúng là ${secretNumber}`);
    }

    setGuess("");
  };

  return <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2>Game Đoán Số</h2>

      <DifficultySelector
        difficulty={difficulty}
        setDifficulty={setDifficulty}
      />

      <p>Lượt còn lại: {remaining}</p>

      <GuessInput
        guess={guess}
        setGuess={setGuess}
        onGuess={handleGuess}
        disabled={status !== "playing"}
      />

      <p>{hint}</p>

      <GuessHistory history={history} />

      <GameStatus status={status} onReset={resetGame} />
    </div>;
};

export default GuessingGame;
