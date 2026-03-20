import { STATUS } from "./components/constants/status";
import { ACTION_TYPE } from "./actions";
import { PLAYER } from "./components/constants/player";



const initialState = {
    status: STATUS.TURN,
    currentPlayer: PLAYER.CROSS,
    field: new Array(9).fill(PLAYER.NOBODY),
};


export const reducer = (state = initialState, { type, payload }) => {
	switch (type) {
		case ACTION_TYPE.SET_CURRENT_PLAYER:
			return {
				...state,
				currentPlayer: payload,
			};
		case ACTION_TYPE.SET_FIELD:
			return {
				...state,
				field: payload,
			};
		case ACTION_TYPE.SET_STATUS:
			return {
				...state,
				status: payload,
			};
		case ACTION_TYPE.RESTART_GAME:
			return initialState;
		default:
			return state;
	}
};