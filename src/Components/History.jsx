import React from "react";

function History({ history }) {
  return (
    <>
      <h4>Lịch sử</h4>
      <ul>
        {history.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default History;
