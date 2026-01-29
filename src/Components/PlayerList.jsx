import React from "react";

function PlayerList({ players, currentPlayer }) {
  return (
    <>
      <h4>Vị trí người chơi</h4>
      <ul>
        {players.map((p, index) => (
          <li key={p.id}>
            {p.name}: Ô {p.position}
            {index === currentPlayer && " <=="}
          </li>
        ))}
      </ul>
    </>
  );
}

export default PlayerList;
