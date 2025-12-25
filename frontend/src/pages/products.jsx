import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "../index.css";

const Products = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fakestore = async () => {
      const response = await fetch("https://fakestoreapi.com/products");
      const jsonData = await response.json();
      setData(jsonData);
    };
    fakestore();
  }, []);

  return (
    <>
      <h1>Fake API Store</h1>
      <div className="container">
        {data.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
};

export default Products;
