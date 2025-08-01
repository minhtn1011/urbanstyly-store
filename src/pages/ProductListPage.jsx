// Trang ProductListPage: hiển thị danh sách sản phẩm dạng lưới

import React from "react";
import { Grid, Typography } from "@mui/material";
import products from "../data/productData";
import ProductCard from "../components/ProductCard";

const ProductListPage = () => {
    return (
        <div style={{ marginTop: 40 }}>
            <Typography variant="h4" gutterBottom>
                Danh sách sản phẩm
            </Typography>
            <Grid container spacing={4}>
                {products.map((product) => (
                    <Grid item xs={12} sm={6} md={3} key={product.id}>
                        <ProductCard product={product} />
                    </Grid>
                ))}
            </Grid>
        </div>
    );
};

export default ProductListPage;
