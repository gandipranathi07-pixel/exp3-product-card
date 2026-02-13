import React from "react";

function ProductCard(props) {
  return (
    <div className="card">
      <h2>{props.title}</h2>
      <p>Price: ${props.price}</p>
      <p>
        {props.inStock ? "In Stock ✅" : "Out of Stock ❌"}
      </p>
    </div>
  );
}

export default ProductCard;
