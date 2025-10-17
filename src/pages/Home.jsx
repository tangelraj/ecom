import React from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../api/products";

const Home = () => {
  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default Home;
