// Component Header: Navbar chính có logo + link + responsive menu

import React, { useState } from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Box,
    Drawer,
    List,
    ListItem,
    ListItemText,
    useTheme,
    useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link as RouterLink } from "react-router-dom";

const navItems = [
    { text: "Trang chủ", path: "/" },
    { text: "Sản phẩm", path: "/products" },
    { text: "Giỏ hàng", path: "/cart" },
];

const Header = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    const toggleDrawer = () => {
        setMobileOpen(!mobileOpen);
    };

    const drawer = (
        <Box onClick={toggleDrawer} sx={{ width: 250 }}>
            <List>
                {navItems.map((item) => (
                    <ListItem
                        button
                        component={RouterLink}
                        to={item.path}
                        key={item.text}
                    >
                        <ListItemText primary={item.text} />
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <>
            <AppBar position="static" color="primary">
                <Toolbar sx={{ justifyContent: "space-between" }}>
                    <Typography
                        variant="h6"
                        component={RouterLink}
                        to="/"
                        sx={{ color: "#fff", textDecoration: "none" }}
                    >
                        UrbanStyle Store
                    </Typography>

                    {isMobile ? (
                        <>
                            <IconButton
                                color="inherit"
                                edge="end"
                                onClick={toggleDrawer}
                                aria-label="menu"
                            >
                                <MenuIcon />
                            </IconButton>
                        </>
                    ) : (
                        <Box>
                            {navItems.map((item) => (
                                <Button
                                    key={item.text}
                                    color="inherit"
                                    component={RouterLink}
                                    to={item.path}
                                    sx={{ textTransform: "none", marginLeft: 1 }}
                                >
                                    {item.text}
                                </Button>
                            ))}
                        </Box>
                    )}
                </Toolbar>
            </AppBar>

            {/* Drawer cho mobile */}
            <Drawer anchor="right" open={mobileOpen} onClose={toggleDrawer}>
                {drawer}
            </Drawer>
        </>
    );
};

export default Header;
