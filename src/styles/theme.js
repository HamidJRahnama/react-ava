// src/styles/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  // این خط را اضافه کن
  direction: 'rtl', 
  
  palette: {
    primary: {
      main: '#00B5A0', // از رنگ اصلی خودت استفاده کن
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    // پیشنهاد: از یک فونت فارسی خوب استفاده کن
    fontFamily: 'Vazirmatn, sans-serif', 
  },
});

export default theme;