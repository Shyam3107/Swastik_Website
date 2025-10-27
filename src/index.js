import React from 'react';
import App from './App';
import swDev from './swDev'
import ReactDOM from 'react-dom/client'; // Note the '/client' import

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // Your React component
  <App />
);

swDev();