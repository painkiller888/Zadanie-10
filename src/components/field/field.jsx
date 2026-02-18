import PropTypes from "prop-types";
import FieldLayout from "./field-layout"
import { PLAYER } from "../constants/player";

function Field ({field, handleCellClick}) {
    
   return <FieldLayout field={field} handleCellClick={handleCellClick}/>
}

export default Field
Field.propTypes = {
	field: PropTypes.arrayOf(
		PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOUGHT, PLAYER.NOBODY]),
	),
	handleCellClick: PropTypes.func,
};