import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { hydrateContent } from './lib/remote.js';
import './index.css';

// Load the latest admin-panel content first, then start the app (it reads that content at import time).
hydrateContent()
  .catch(() => {})
  .finally(async () => {
    const { default: App } = await import('./App.jsx');
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });
