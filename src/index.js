// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';

import App from './App';
import { ThemeProvider } from '@mui/material/styles';
import theme from './styles/theme';

import "./index.css";
import "./assets/font.css";

// Create an Emotion cache instance configured for Right-to-Left (RTL) layout.
// The `rtlPlugin` automatically flips directional CSS properties (e.g., margin-left becomes margin-right).
const cache = createCache({
  key: 'muirtl',
  stylisPlugins: [rtlPlugin],
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <App />
      </ThemeProvider>
    </CacheProvider>
  </React.StrictMode>
);