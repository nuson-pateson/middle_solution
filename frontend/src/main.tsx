import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { EstimatePage } from './pages/EstimatePage';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EstimatePage />
  </StrictMode>,
);
