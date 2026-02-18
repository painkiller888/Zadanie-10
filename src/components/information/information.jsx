import PropTypes from "prop-types";
import { PLAYER_ACTION } from "../constants/player-action";
import { PLAYER_NAME } from "../constants/player-name";
import { STATUS } from "../constants/status";
import { PLAYER } from "../constants/player";
import InformationLayout from "./information-layout";

function Information ({status,currentPlayer}) {
    const playerAction = PLAYER_ACTION[status];
    const playerName = PLAYER_NAME[currentPlayer];
    const information = status === STATUS.DRAW ? 'Ничья' : `${playerAction}: ${playerName}`;
  return <InformationLayout information = {information} />
}
export default Information
Information.propTypes = {
	status: PropTypes.oneOf([STATUS.DRAW, STATUS.TURN, STATUS.WIN]),
	currentPlayer: PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOUGHT, PLAYER.NOBODY]),
};
