// pages/HomePage.jsx – Trang chủ hiển thị banner

import React from "react";
import { Typography, Box } from "@mui/material";

const HomePage = () => {
    return (
        <Box sx={{ mt: 5, textAlign: "center" }}>
            <Typography variant="h4" gutterBottom>
                Chào mừng đến với UrbanStyle Store
            </Typography>
            <Typography variant="body1">
                Cửa hàng giày & thời trang thể thao dành cho giới trẻ
            </Typography>
        </Box>
    );
};

export default HomePage;
