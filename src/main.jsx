
import { createRoot } from 'react-dom/client'
import Game from './Game.jsx';
import { ReduxRenderer } from './redux-manager.jsx';
import { store } from './store.jsx';
createRoot(document.getElementById('root')).render(
  <ReduxRenderer store={store}>
    <Game />
  </ReduxRenderer>,
)
