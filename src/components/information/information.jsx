
import { PLAYER_ACTION } from "../constants/player-action";
import { PLAYER_NAME } from "../constants/player-name";
import { STATUS } from "../constants/status";
import InformationLayout from "./information-layout";
import { useReduxState } from "../../redux-manager";

export const Information = () => {
	const { status, currentPlayer } = useReduxState();

	const playerAction = PLAYER_ACTION[status];
	const playerName = PLAYER_NAME[currentPlayer];

	const information =
		status === STATUS.DRAW ? 'Ничья' : `${playerAction}: ${playerName}`;

	return <InformationLayout information={information} />;
};

