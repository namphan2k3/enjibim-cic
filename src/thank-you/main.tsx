import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThankYouApp } from './ThankYouApp';
import './thank-you.css';

createRoot(document.getElementById('thank-you-root')!).render(
  <StrictMode>
    <ThankYouApp />
  </StrictMode>,
);
