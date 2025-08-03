import React, { useEffect, useState } from "react";
import ProductCard from "./productCard";
import Search from "./Search";
import { Grid } from "@mui/material";
import axios from "axios";

function Product() {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setAllProducts(response.data);
      setFilteredProducts(response.data);
    } catch (error) {
      console.error("Failed to fetch products", error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const handleSearch = (query) => {
    const filtered = allProducts.filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  return (
    <>
      <Search onSearchChange={handleSearch} />
      <Grid container spacing={4} style={{ margin: "10px" }}>
        {filteredProducts.map((res) => (
          <Grid item xs={12} sm={6} md={4} key={res.id}>
            <ProductCard product={res} />
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export default Product;
