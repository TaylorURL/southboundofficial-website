import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from '@app/App.jsx';
import './styles/index.css';
import { syncThemeColor } from '@app/services/themes/ThemeColorService.js';

const container = document.getElementById('root');
const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Hydrate only when the prerendered stamp matches this path; the dev server
// and the 404 page carry no stamp and render from scratch.
const path = window.location.pathname.replace(/(.)\/$/, '$1');

if (container.getAttribute('data-prerendered') === path) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}

syncThemeColor();
