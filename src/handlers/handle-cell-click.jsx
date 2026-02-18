import { STATUS } from "../components/constants/status";
import { PLAYER } from "../components/constants/player";
import checkWin from "../utils/check-win";


function handleCellClick ({status,field,currentPlayer,setField,setStatus,setCurrentPlayer}, cellIndex) {
    if (
      status === STATUS.WIN ||
      status === STATUS.DRAW ||
      field[cellIndex] !== PLAYER.NOBODY
    ) {
      return;
    }

    const newField = [...field];

    newField[cellIndex] = currentPlayer;

    setField(newField);

    if (checkWin(newField, currentPlayer)) {
      setStatus(STATUS.WIN);
    } else if (newField.some((cellPlayer) => cellPlayer === PLAYER.NOBODY)) {
      setCurrentPlayer(
        currentPlayer === PLAYER.CROSS ? PLAYER.NOUGHT : PLAYER.CROSS,
      );
    } else {
      setStatus(STATUS.DRAW);
    }
  };
  export default handleCellClick