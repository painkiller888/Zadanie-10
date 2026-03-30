
import { createRoot } from 'react-dom/client'
import {Game} from './Game.jsx';
import { Provider } from 'react-redux';
import { store } from './store.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <Game />
  </Provider>,
)
