import React from "react";

function Winner({ winner, onReset }) {
  if (!winner) return null;
  return (
    <div>
      <h3>{winner} chiến thắng!</h3>
      <button onClick={onReset}>Chơi lại</button>
    </div>
  );
}

export default Winner;
