import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

// Generate unique ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// Seed products
const initialProducts = [
  { id: generateId(), name: "Laptop", price: 60000, quantity: 10 },
  { id: generateId(), name: "Mouse", price: 500, quantity: 3 },
  { id: generateId(), name: "Keyboard", price: 1500, quantity: 7 },
];

// Initialize products from localStorage
const getInitialProducts = () => {
  try {
    const stored = localStorage.getItem("products");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.log("Error reading localStorage:", error);
  }
  return initialProducts;
};

export default function App() {
  const [products, setProducts] = useState(getInitialProducts());
  const [search, setSearch] = useState("");

  // Save products to localStorage whenever changed
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Add product
  const addProduct = (product) => {
    setProducts([...products, { ...product, id: generateId() }]);
  };

  // Update product
  const updateProduct = (id, updated) => {
    setProducts(products.map(p => (p.id === id ? { ...p, ...updated } : p)));
  };

  // Delete product
  const deleteProduct = (id) => {
    const item = products.find(p => p.id === id);
    if (window.confirm(`Delete "${item?.name}"?`)) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  // Filter products based on search
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // Stats
  const totalProducts = products.length;
  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const lowStockCount = products.filter(p => p.quantity < 5).length;

  return (
    <div className="container">
      <Header />

      {/* Stats */}
      <div className="stats">
        <div>Total Products: {totalProducts}</div>
        <div>Total Value: ₹{totalValue.toLocaleString()}</div>
        <div>Low Stock (&lt;5): {lowStockCount}</div>
      </div>

      {/* Add Product Form */}
      <ProductForm onAdd={addProduct} />

      {/* Search */}
      <div className="search-container">
        <input
          className="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Product Table */}
      <ProductList
        products={filteredProducts}
        onUpdate={updateProduct}
        onDelete={deleteProduct}
      />

      {filteredProducts.length === 0 && <div>No products found.</div>}
    </div>
  );
}
