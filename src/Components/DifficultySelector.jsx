import React from "react";

function DifficultySelector({ difficulty, setDifficulty }) {
  return (
    <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
      <option value="easy">Dễ (1-50)</option>
      <option value="medium">Trung bình (1-100)</option>
      <option value="hard">Khó (1-200)</option>
    </select>
  );
}

export default DifficultySelector;
