import React from "react";

function GuessHistory({ history }) {
  if (history.length === 0) return <p>Chưa có lượt đoán nào</p>;
  return (
    <>
      <h4>Lịch sử đoán</h4>
      <ul>
        {history.map((item, index) => (
          <li key={index} style={{ color: item.color }}>
            {item.value}
          </li>
        ))}
      </ul>
    </>
  );
}

export default GuessHistory;
