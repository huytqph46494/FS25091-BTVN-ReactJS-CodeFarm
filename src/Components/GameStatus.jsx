import React from "react";

function GameStatus({ status, onReset }) {
  if (status === "playing") return null;
  return (
    <div>
      <h3>{status === "win" ? "Bạn thắng!" : "Bạn thua!"}</h3>
      <button onClick={onReset}>Chơi lại</button>
    </div>
  );
}

export default GameStatus;
