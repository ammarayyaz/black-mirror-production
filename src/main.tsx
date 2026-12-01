import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to find the root element');
}

const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production pages arrive pre-rendered (scripts/prerender.mjs): attach to that
// HTML instead of rebuilding it. The dev server sends an empty root.
if (rootElement.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
