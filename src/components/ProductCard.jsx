// Component ProductCard: Hiển thị từng sản phẩm trong card MUI

import React from "react";
import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    CardActions,
    Button,
} from "@mui/material";

const ProductCard = ({ product }) => {
    return (
        <Card sx={{ maxWidth: 280, mx: "auto", boxShadow: 3 }}>
            <CardMedia
                component="img"
                height="200"
                image={product.image}
                alt={product.name}
                sx={{ objectFit: "contain", p: 2 }}
            />
            <CardContent>
                <Typography variant="h6" gutterBottom>
                    {product.name}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    {product.price.toLocaleString()}₫
                </Typography>
            </CardContent>
            <CardActions>
                <Button size="small" variant="contained" fullWidth>
                    Thêm vào giỏ
                </Button>
            </CardActions>
        </Card>
    );
};

export default ProductCard;
