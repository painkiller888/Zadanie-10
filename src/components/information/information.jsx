import PropTypes from 'prop-types';
import { PLAYER_ACTION } from '../constants/player-action';
import { PLAYER_NAME } from '../constants/player-name';
import { STATUS } from '../constants/status';
import { PLAYER } from '../constants/player';
import {InformationLayout} from './information-layout';
import { connect} from 'react-redux';
import { selectCurrentPlayer, selectStatus } from '../../selectors';
import { Component } from 'react';

export class InformationContainer extends Component {
	render() {
		const {status, currentPlayer} = this.props;

		const playerAction = PLAYER_ACTION[status];
		const playerName = PLAYER_NAME[currentPlayer];

		const information =
			status === STATUS.DRAW ? 'Ничья' : `${playerAction}: ${playerName}`;

		return <InformationLayout information={information} />;
	}
};

const mapStateToProps = (state) => ({
  status: selectStatus(state),
  currentPlayer: selectCurrentPlayer(state),
});

export const Information = connect(mapStateToProps)(InformationContainer);


InformationContainer.propTypes = {
	status: PropTypes.oneOf(Object.values(STATUS)).isRequired,
	currentPlayer: PropTypes.oneOf(Object.values(PLAYER)).isRequired,
};
