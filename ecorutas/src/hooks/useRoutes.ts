import { useState, useEffect } from "react";

export function usePoints() {
  const [points, setPoints] = useState<number>(0);

  useEffect(() => {
    const saved = localStorage.getItem("user_points");
    if (saved) setPoints(parseInt(saved));
  }, []);

  const addPoints = (value: number) => {
    const newPoints = points + value;
    setPoints(newPoints);
    localStorage.setItem("user_points", newPoints.toString());
  };

  return { points, addPoints };
}
