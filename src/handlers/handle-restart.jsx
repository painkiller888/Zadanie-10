import { STATUS } from "../components/constants/status";
import { PLAYER } from "../components/constants/player";


function handleRestart ({setStatus,setCurrentPlayer,setField})  {
    setStatus(STATUS.TURN);
    setCurrentPlayer(PLAYER.CROSS);
    setField(new Array(9).fill(PLAYER.NOBODY));
  };
  export default handleRestart