<<<<<<< HEAD
import ProductCard from './ProductCard';
import '../styles/ProductList.css';

function ProductList({ products, onAddToCart }) {
  return (
    <div className="product-list">
      <h2 className="section-title">Our Products</h2>

      <div className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
=======
import React from 'react';
import ProductCard from './ProductCard';
import '../styles/ProductList.css';

function ProductList({ products }) {
  return (
    <div className="product-list">
      <h2 className="section-title">Our Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
>>>>>>> 8dc45515305e82967a8709d2a82fd07c55c774c4
        ))}
      </div>
    </div>
  );
}

export default ProductList;