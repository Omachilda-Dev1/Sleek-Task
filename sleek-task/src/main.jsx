import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/archivo/standard.css';
import '@fontsource-variable/geist-mono';
import './styles/tokens.css';
import './styles/app.css';
import './styles/board.css';
import './styles/drawer.css';
import './styles/views.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
