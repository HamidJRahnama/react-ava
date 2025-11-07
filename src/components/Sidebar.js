import React from 'react';
import { Box, Typography } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';

import sidebarBackground from '../assets/images/Alefba-Group.png';
import sidebarTitleIcon from '../assets/images/sidebar-title-icon.png';
import archiveIcon from '../assets/images/archive-icon.svg';
import speechIcon from '../assets/images/speech-icon.svg';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Determines if the given path is the current active route.
  const isActive = (path) => location.pathname === path;

  // Navigates to the specified path.
  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <Box
      sx={{
        width: '170px',
        height: '100%',
        position: 'sticky',
        top: 0,
        borderRadius: '0px 10px 10px 0px',
        // Combines a background image with a gradient fallback.
        backgroundImage: `url(${sidebarBackground}), linear-gradient(to bottom, #00B5A0, #00C69B)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header section with logo and title */}
      <Box
        sx={{
          paddingTop: '30px',
          display: 'flex',
          justifyContent: "center",
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <Box
          component="img"
          src={sidebarTitleIcon}
          alt="آوا icon"
          sx={{ height: '24px' }}
        />
        <Typography
          sx={{
            fontFamily: 'IRANYekan, sans-serif',
            fontWeight: 700,
            fontSize: '20px',
            lineHeight: 1,
            letterSpacing: 0,
            textAlign: 'right',
            color: '#FFFFFF',
          }}
        >
          آوا
        </Typography>
      </Box>

      {/* Navigation links container */}
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 16px',
          gap: '16px',
        }}
      >
        {/* Navigation button for "Speech" page */}
        <Box
          onClick={() => handleNavigation('/speech')}
          sx={{
            width: '90%',
            height: '48px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px',
            padding: '0 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            // Dynamic background color based on active state
            backgroundColor: isActive('/speech') ? '#02816E' : 'transparent',
            transition: 'background-color 0.2s ease',
            '&:hover': {
              backgroundColor: isActive('/speech') ? '#02816E' : 'rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <Box
            component="img"
            src={speechIcon}
            alt="تبدیل گفتار"
            sx={{
              height: '20px',
              width: '20px',
              // Icon color changes based on active state
              filter: isActive('/speech') ? 'none' : 'brightness(0) invert(1)',
            }}
          />
          <Typography
            sx={{
              fontFamily: 'IRANYekan, sans-serif',
              fontWeight: isActive('/speech') ? 700 : 400,
              fontStyle: isActive('/speech') ? 'Bold' : 'Regular',
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '0%',
              textAlign: 'right',
              color: '#FFFFFF',
            }}
          >
            تبدیل گفتار
          </Typography>
        </Box>

        {/* Navigation button for "Archive" page - Note: Styles are repetitive with the button above. */}
        <Box
          onClick={() => handleNavigation('/archive')}
          sx={{
            width: '90%',
            height: '48px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px',
            padding: '0 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            backgroundColor: isActive('/archive') ? '#02816E' : 'transparent',
            transition: 'background-color 0.2s ease',
            '&:hover': {
              backgroundColor: isActive('/archive') ? '#02816E' : 'rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <Box
            component="img"
            src={archiveIcon}
            alt="آرشیو"
            sx={{
              height: '20px',
              width: '20px',
              filter: isActive('/archive') ? 'none' : 'brightness(0) invert(1)',
            }}
          />
          <Typography
            sx={{
              fontFamily: 'IRANYekan, sans-serif',
              fontWeight: isActive('/archive') ? 700 : 400,
              fontStyle: isActive('/archive') ? 'Bold' : 'Regular',
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '0%',
              textAlign: 'right',
              color: '#FFFFFF',
            }}
          >
            آرشیو
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Sidebar;