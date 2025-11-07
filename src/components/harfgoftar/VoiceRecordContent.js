import React from 'react';
import { Box, Typography } from '@mui/material';

const VoiceRecordContent = ({ tabdata }) => {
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
      {/* Button container with background color */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          backgroundColor: tabdata.color,
          cursor: 'pointer',
        }}
      >
        {/* Icon (with white filter) */}
        <Box
          component="img"
          src={tabdata.icon}
          alt="Microphone Icon"
          sx={{
            width: '40px',
            height: '40px',
            filter: 'brightness(0) saturate(100%) invert(100%)',
          }}
        />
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
        برای شروع به صحبت، دکمه را فشار دهید<br />
        متن پیاده شده آن، در اینجا ظاهر شود
      </Typography>
    </Box>
  );
};

export default VoiceRecordContent;
