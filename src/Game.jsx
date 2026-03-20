import { useDispatch } from './redux-manager';
import GameLayout from './game-layout';
import { RESTART_GAME } from './actions';


function Game() {
  const dispatch = useDispatch();
  const handleRestart = () => {
    dispatch(RESTART_GAME)
  };


	return <GameLayout handleRestart={handleRestart} />;
}

export default Game;
