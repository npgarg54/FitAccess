import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/design.css'; // New global styles

import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
