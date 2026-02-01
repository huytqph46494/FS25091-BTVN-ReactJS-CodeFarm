import { useEffect, useRef, useState } from "react";
import TimeInput from "./Components/TimeInput";
import CountdownDisplay from "./Components/CountdownDisplay";
import ControlButtons from "./Components/ControlButtons";

function App() {
  const [inputSeconds, setInputSeconds] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const intervalRef = useRef(null);

  const isValidInput = Number(inputSeconds) > 0;

  const startCountdown = () => {
    if (!isValidInput) return;

    if (!isPaused) {
      setTimeLeft(Number(inputSeconds));
    }

    setIsRunning(true);
    setIsPaused(false);
  };

  const pauseCountdown = () => {
    setIsRunning(false);
    setIsPaused(true);
  };

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      setIsPaused(false);
    }
  }, [timeLeft, isRunning]);

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <TimeInput
        value={inputSeconds}
        onChange={setInputSeconds}
        disabled={isRunning || isPaused}
      />

      <CountdownDisplay time={timeLeft} />

      <ControlButtons
        isRunning={isRunning}
        isPaused={isPaused}
        canStart={isValidInput && !isRunning}
        onStart={startCountdown}
        onPause={pauseCountdown}
      />
    </div>
  );
}

export default App;
