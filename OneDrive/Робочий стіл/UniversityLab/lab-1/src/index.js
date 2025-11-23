import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux'; // Імпорт провайдера
import { store } from './redux/store';  // Імпорт нашого стору
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* Тепер Redux доступний у всьому додатку */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);