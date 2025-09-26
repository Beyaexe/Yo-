import { useState, useEffect } from "react";

export function useTimer(maxTime = 60000) {
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [timerStarted, setTimerStarted] = useState(false);

  useEffect(() => {
    if (!timerStarted) return;

    const interval = setInterval(() => {
      setElapsedTime(Date.now() - startTime);
    }, 100);

    return () => clearInterval(interval);
  }, [timerStarted, startTime]);

  const start = () => {
    if (!timerStarted) {
      setStartTime(Date.now());
      setTimerStarted(true);
    }
  };

  const stop = () => setTimerStarted(false);

  const reset = () => {
    setStartTime(null);
    setElapsedTime(0);
    setTimerStarted(false);
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = ms % 1000;
    return `${minutes}:${seconds.toString().padStart(2, "0")}.${Math.floor(milliseconds / 10).toString().padStart(2, "0")}`;
  };

  return {
    elapsedTime,
    remainingTime: maxTime - elapsedTime,
    start,
    stop,
    reset,
    formatTime,
    timerStarted
  };
}
