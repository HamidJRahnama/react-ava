import React, { useState, useRef } from 'react';
import { Box, Typography, ClickAwayListener } from '@mui/material';

import userIcon from '../assets/images/user-Icon.svg';
import logoutIcon from '../assets/images/logout.svg';
import dropIcon from '../assets/images/drop-Icon.svg';

const Header = () => {
  // State to control the visibility of the dropdown menu.
  const [open, setOpen] = useState(false);
  
  // Ref to attach to the dropdown container for the ClickAwayListener.
  const containerRef = useRef(null);

  // Common styles for reusable icon coloring.
  const iconStyles = {
    filter: 'invert(70%) sepia(99%) saturate(615%) hue-rotate(127deg) brightness(94%) contrast(89%)', // Filter for #00BA9F
  };

  // Common styles for reusable typography.
  const typographyStyles = {
    fontFamily: 'IRANYekan, sans-serif',
    fontWeight: 400,
    fontStyle: 'normal',
    fontSize: '15px',
    lineHeight: '100%',
    letterSpacing: 0,
  };

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  return (
    // Main container to align the user menu to the right.
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        padding: '24px',
      }}
    >
      <ClickAwayListener onClickAway={() => setOpen(false)}>
        <Box
          ref={containerRef}
          onClick={handleToggle}
          sx={{
            width: '121px',
            height: open ? '75px' : '37px', // Animate height based on the 'open' state.
            borderColor: '#00BA9F',
            borderWidth: '2px',
            borderStyle: 'solid',
            borderRadius: '20px',
            color: '#00BA9F',
            fontFamily: 'IRANYekan, sans-serif',
            fontSize: '14px',
            fontWeight: 400,
            cursor: 'pointer',
            overflow: 'hidden',
            transition: 'height 0.3s ease-in-out',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',

            '&:hover': {
              borderColor: '#009683',
              color: '#009683',
              backgroundColor: 'rgba(0, 186, 159, 0.04)',
            },
          }}
        >
          {/* User info section (always visible). */}
          <Box
            sx={{
              height: '37px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              px: 2,
              gap: '8px',
            }}
          >
            <Box component="img" src={userIcon} alt="User Icon" sx={{ height: '20px', ...iconStyles }} />
            <Typography sx={typographyStyles}>مهمان</Typography>
            <Box
              component="img"
              src={dropIcon}
              alt="Dropdown Icon"
              sx={{
                height: '5px',
                transition: 'transform 0.2s ease-in-out',
                transform: open ? 'rotate(180deg)' : 'rotate(0deg)', // Rotate icon on open/close.
                marginInlineEnd: '4px',
                ...iconStyles, // Apply color filter.
              }}
            />
          </Box>

          {/* Separator line between user info and logout option. */}
          {open && (
            <Box
              sx={{
                height: '1px',
                backgroundColor: '#00BA9F',
                width: '80%',
                mx: 'auto',
              }}
            />
          )}

          {/* Logout option (visible only when dropdown is open). */}
          {open && (
            <Box
              sx={{
                height: '37px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-around',
                px: 2,
                gap: '8px',
                '&:hover': {
                  backgroundColor: 'rgba(0, 186, 159, 0.08)',
                },
              }}
              onClick={(e) => {
                e.stopPropagation(); // Prevent the parent's onClick (handleToggle) from being triggered.
                console.log('Logout clicked'); // Placeholder for actual logout logic.
                setOpen(false);
              }}
            >
              <Box component="img" src={logoutIcon} alt="Logout Icon" sx={{ height: '20px', ...iconStyles }} />
              <Typography sx={typographyStyles}>خروج</Typography>
              {/* Invisible icon to maintain layout consistency with the item above. */}
              <Box
                component="img"
                src={dropIcon}
                alt="Dropdown Icon"
                sx={{
                  visibility: 'hidden',
                  height: '5px',
                  marginInlineEnd: '4px',
                  ...iconStyles,
                }}
              />
            </Box>
          )}
        </Box>
      </ClickAwayListener>
    </Box>
  );
};

export default Header;