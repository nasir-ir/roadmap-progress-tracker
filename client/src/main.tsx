/**
 * Application Entry Point
 *
 * Finds the root HTML element and mounts the React application into it.
 * This is the first application file loaded by the browser.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
