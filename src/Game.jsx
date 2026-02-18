import { useState } from "react";
import GameLayout from "./game-layout";
import { STATUS } from "./components/constants/status";
import { PLAYER } from "./components/constants/player";
import handleCellClick from "./handlers/handle-cell-click";
import handleRestart from "./handlers/handle-restart";

function Game() {
  const [status, setStatus] = useState(STATUS.TURN);
  const [currentPlayer, setCurrentPlayer] = useState(PLAYER.CROSS);
  const [field, setField] = useState(new Array(9).fill(PLAYER.NOBODY));

  const state = {
    status,
    setStatus,
    currentPlayer,
    setCurrentPlayer,
    field,
    setField,
  };

  return (
    <GameLayout
      status={status}
      currentPlayer={currentPlayer}
      field={field}
      handleCellClick={(cellIndex) => handleCellClick(state, cellIndex)}
      handleRestart= {() => handleRestart(state)}
    />
  );
}

export default Game;
