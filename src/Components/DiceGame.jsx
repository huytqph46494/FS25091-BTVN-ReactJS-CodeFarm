import React from "react";
import { useState } from "react";
import PlayerSetup from "./PlayerSetup";
import PlayerList from "./PlayerList";
import DiceControl from "./DiceControl";
import History from "./History";
import Winner from "./Winner";

const FINISH = 30;
function DiceGame() {
  const [players, setPlayers] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [history, setHistory] = useState([]);
  const [winner, setWinner] = useState(null);
  const startGame = (count) => {
    const newPlayers = Array.from({ length: count }, (_, i) => ({
      id: i,
      name: `Người chơi ${i + 1}`,
      position: 0,
    }));
    setPlayers(newPlayers);
    setCurrentPlayer(0);
    setHistory([]);
    setWinner(null);
  };

  const rollDice = () => {
    if (winner !== null) return;

    const dice = Math.floor(Math.random() * 6) + 1;

    const updatedPlayers = [...players];
    let newPos = updatedPlayers[currentPlayer].position + dice;

    if (newPos >= FINISH) {
      newPos = FINISH;
      setWinner(updatedPlayers[currentPlayer].name);
    }

    updatedPlayers[currentPlayer].position = newPos;
    setPlayers(updatedPlayers);

    setHistory([
      ...history,
      `${updatedPlayers[currentPlayer].name} tung được ${dice}`,
    ]);

    if (dice !== 6 && winner === null) {
      setCurrentPlayer((currentPlayer + 1) % players.length);
    }
  };

  const resetGame = () => {
    setPlayers([]);
    setWinner(null);
    setHistory([]);
  };
  return (
    <div style={{ maxWidth: 500, margin: "auto" }}>
      <h2>Cuộc Đua Xúc Xắc</h2>

      {players.length === 0 && <PlayerSetup onStart={startGame} />}

      {players.length > 0 && (
        <>
          <PlayerList players={players} currentPlayer={currentPlayer} />
          <DiceControl onRoll={rollDice} disabled={winner !== null} />
          <History history={history} />
        </>
      )}

      <Winner winner={winner} onReset={resetGame} />
    </div>
  );
}

export default DiceGame;
