// theme/theme.js – Thiết lập theme màu chủ đạo

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#1e88e5', // xanh năng động
        },
        secondary: {
            main: '#ff4081', // hồng trẻ trung
        },
        background: {
            default: '#f9f9f9',
        },
    },
    typography: {
        fontFamily: 'Roboto, sans-serif',
        h5: {
            fontWeight: 700,
        },
    },
});

export default theme;
