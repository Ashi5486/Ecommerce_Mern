import React from 'react';
// import ProductCard from '../ui/ProductCard';

const ProductList = ({ products = [] }) => {
  if (!products || products.length === 0) {
    return (
      <div className="flex justify-center p-4 text-gray-500">
        No products found.
      </div>
    );
  }

  return (
    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {products.map(product => (
        <div
          key={product.id}
          className="border rounded-md p-4 bg-white shadow hover:shadow-md transition"
        >
          <h2 className="font-semibold text-lg">{product.title}</h2>
          {product.category && <p>Category: {product.category}</p>}
          {product.brand && <p>Brand: {product.brand}</p>}
          <p className="font-bold">Price: ₹{product.price}</p>
          {product.originalPrice && product.discount && (
            <p className="text-sm text-gray-500 line-through">
              ₹{product.originalPrice} ({product.discount}% off)
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProductList;
