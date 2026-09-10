import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Suppress errors from browser extensions injected into the DOM
window.addEventListener('error', (e) => {
  if (
    (e.filename && (e.filename.includes('chrome-extension://') || e.filename.includes('moz-extension://'))) ||
    (e.message && e.message.includes('M_ID'))
  ) {
    e.stopImmediatePropagation();
    e.preventDefault();
  }
}, true);

window.addEventListener('unhandledrejection', (e) => {
  if (
    e.reason?.stack &&
    (e.reason.stack.includes('chrome-extension://') || e.reason.stack.includes('moz-extension://'))
  ) {
    e.stopImmediatePropagation();
    e.preventDefault();
  }
}, true);


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

