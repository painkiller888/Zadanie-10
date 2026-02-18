import PropTypes from 'prop-types'
import Field from './components/field/field';
import Information from './components/information/information';
import styles from './game.module.css';
import { PLAYER } from './components/constants/player';
import { STATUS } from './components/constants/status';
function GameLayout ({status, currentPlayer, field, handleCellClick,handleRestart}) {
  
    return (
        <div className={styles.game}>
      <Information status={status} currentPlayer={currentPlayer}/>
      <Field field={field} handleCellClick = {handleCellClick} />
      <button className={styles.restartButton} onClick={handleRestart}>Начать заново</button>
    </div>
    )
}

export default GameLayout


GameLayout.propTypes = {
	status: PropTypes.oneOf([STATUS.DRAW, STATUS.TURN, STATUS.WIN]),
	currentPlayer: PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOUGHT, PLAYER.NOBODY]),
	field: PropTypes.arrayOf(
		PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOUGHT, PLAYER.NOBODY]),
	),
	handleCellClick: PropTypes.func,
	handleRestart: PropTypes.func,
};