import { useSelector,useDispatch } from "react-redux";
import FieldLayout from "./field-layout"
import { PLAYER } from "../constants/player";
import { STATUS } from "../constants/status";
import checkWin from "../../utils/check-win";
import { setCurrentPlayer,setField,setStatus } from "../../actions";
import { selectCurrentPlayer,selectField,selectStatus } from "../../selectors";

function Field () {
   const status = useSelector(selectStatus);
   const currentPlayer = useSelector(selectCurrentPlayer);
   const field = useSelector(selectField);

   const dispatch = useDispatch();

   const handleCellClick = (cellIndex) => {
	 if (
      status === STATUS.WIN ||
      status === STATUS.DRAW ||
      field[cellIndex] !== PLAYER.NOBODY
    ) {
      return;
    }

    const newField = [...field];

    newField[cellIndex] = currentPlayer;

    dispatch(setField(newField));

    if (checkWin(newField, currentPlayer)) {
      dispatch(setStatus(STATUS.WIN));
    } else if (newField.some((cellPlayer) => cellPlayer === PLAYER.NOBODY)) {
      dispatch(setCurrentPlayer(
        currentPlayer === PLAYER.CROSS ? PLAYER.NOUGHT : PLAYER.CROSS,
      ));
    } else {
      dispatch(setStatus(STATUS.DRAW));
    }
   }

    
   return <FieldLayout field={field} handleCellClick={handleCellClick}/>
}

export default Field
