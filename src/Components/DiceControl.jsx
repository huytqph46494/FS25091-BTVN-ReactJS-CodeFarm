import React from "react";

function DiceControl({ onRoll, disabled }) {
  return (
    <button onClick={onRoll} disabled={disabled}>
      Tung xúc xắc
    </button>
  );
}

export default DiceControl;
