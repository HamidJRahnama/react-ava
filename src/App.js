import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { Box } from '@mui/material';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HarfGoftar from './pages/HarfGoftar';
import Archive from './pages/Archive';

// Main application component with routing and layout structure.
function App() {
  return (
    <Router>
      {/* Main container: a full-height flexbox to prevent page-level scrolling. */}
      <Box
        sx={{
          display: 'flex',
          height: '100vh',
          backgroundColor: "#ffffff",
          overflow: 'hidden',
        }}
      >
        <Sidebar />
        {/* Main content area: grows to fill available space, contains header and routes. */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'auto',
          }}
        >
          <Header />
          {/* Container for page content, allows it to grow and scroll independently. */}
          <Box sx={{ flexGrow: 1, px: 3 }}>
            <Routes>
              <Route path="/speech" element={<HarfGoftar />} />
              <Route path="/archive" element={<Archive />} />
              <Route path="/" element={<HarfGoftar />} /> {/* Default route, redirects to the main page. */}
            </Routes>
          </Box>
        </Box>
      </Box>
    </Router>
  );
}

export default App;