import React, { useState } from "react";

function PlayerSetup({ onStart }) {
  const [count, setCount] = useState(2);
  return (
    <div>
      <h4>Nhập số người chơi (2–6)</h4>
      <input
        type="number"
        min={2}
        max={6}
        value={count}
        onChange={(e) => setCount(e.target.value)}
      />
      <button onClick={() => onStart(Number(count))}>Bắt đầu</button>
    </div>
  );
}

export default PlayerSetup;
