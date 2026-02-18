import PropTypes from "prop-types";
import { PLAYER_SIGN } from "../constants/player-sign";
import { PLAYER } from "../constants/player";
import styles from "./field.module.css";
function FieldLayout ({ field,handleCellClick }) {
  return (
    <div className={styles.field}>
      {field.map((cellPlayer, index) => (
        <button 
        key={index} 
        className={styles.cell} 
        onClick={() => handleCellClick(index)}>
          {PLAYER_SIGN[cellPlayer]}
        </button>
      ))}
    </div>
  );
}
export default FieldLayout;
FieldLayout.propTypes = {
	field: PropTypes.arrayOf(
		PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOUGHT, PLAYER.NOBODY]),
	),
	handleCellClick: PropTypes.func,
};