import React from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {

  const products = [
    { title: "Wireless Headphones", price: 129.99, inStock: true },
    { title: "Mechanical Keyboard", price: 89.99, inStock: false },
    { title: "Smart Watch", price: 199.99, inStock: true }
  ];

  return (
    <div className="container">
      {products.map((product, index) => (
        <ProductCard
          key={index}
          title={product.title}
          price={product.price}
          inStock={product.inStock}
        />
      ))}
    </div>
  );
}

export default App;




