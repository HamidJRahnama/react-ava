import React from 'react';
import { Box, Typography } from '@mui/material';

const LinkContent = ({ tabdata }) => {
  const handleIconClick = () => {
    console.log('Link icon clicked!');
    // You can add your link handling logic here
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
      }}
    >
      {/* Input container with dynamic border color */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          width: '100%',
          maxWidth: '400px',
          border: `1px solid ${tabdata.color}`,
          borderRadius: '30px',
          padding: '10px',
          backgroundColor: '#ffffff',
        }}
      >
        {/* Right section: text input field */}
        <Box
          component="input"
          type="text"
          placeholder="example.com/sample.mp3"
          sx={{
            flexGrow: 1,
            border: 'none',
            outline: 'none',
            fontFamily: 'IRANYekan, sans-serif',
            fontSize: '16px',
            color: '#333',
            backgroundColor: 'transparent',
            padding: '10px 0',
            marginLeft: '8px',
          }}
        />

        {/* Left section: colored circular icon button */}
        <Box
          onClick={handleIconClick}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: tabdata.color,
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <Box
            component="img"
            src={tabdata.icon}
            alt="Link Icon"
            sx={{
              width: '20px',
              height: '20px',
              filter: 'brightness(0) saturate(100%) invert(100%)', // makes icon white
            }}
          />
        </Box>
      </Box>

      {/* Description text */}
      <Typography
        sx={{
          width: '276px',
          height: '56px',
          fontFamily: 'IRANYekan, sans-serif',
          fontWeight: 300,
          fontStyle: 'normal',
          fontSize: '16px',
          lineHeight: '100%',
          letterSpacing: '0%',
          textAlign: 'center',
          color: '#626262',
          mt: 3,
        }}
      >
        نشانی اینترنتی فایل حاوی گفتار (صوتی/تصویری) را وارد و دکمه را فشار دهید
      </Typography>
    </Box>
  );
};

export default LinkContent;
