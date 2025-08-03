import React from "react";
import { Card, CardContent, CardMedia, Typography } from "@mui/material";

function ProductCard({ product }) {
  return (
    <Card
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems:"center",
        height: "100%",
        minWidth:'250px',
        maxWidth:'250px'
      }}
    >
      <CardMedia
        component="img"
        image={product.image}
        alt={product.title}
        style={{
          height: "180px",
          width: "100%",
          objectFit: "contain",
        }}
      />
      <CardContent style={{ flexGrow: 1 }}>
        <Typography variant="h6">
          {product.title}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Category: {product.category}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Price: ${product.price}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Rating: {product.rating.rate} ⭐ ({product.rating.count} reviews)
        </Typography>
      </CardContent>
    </Card>
  );
}

export default ProductCard;
