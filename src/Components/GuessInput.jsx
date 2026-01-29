import React from "react";

function GuessInput({ guess, setGuess, onGuess, disabled }) {
  return (
    <div>
      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        placeholder="Nhập số cần đoán"
        disabled={disabled}
      />
      <button onClick={onGuess} disabled={disabled}>
        Đoán
      </button>
    </div>
  );
}

export default GuessInput;
