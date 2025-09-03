import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

// Simple id generator
const makeId = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

// Initial seed (used once if nothing in localStorage)
const SEED = [
  { id: makeId(), name: "Laptop", price: 60000, quantity: 10 },
  { id: makeId(), name: "Mouse", price: 500, quantity: 3 },   // low stock example
  { id: makeId(), name: "Keyboard", price: 1500, quantity: 7 }
];

export default function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // Load from localStorage once
  useEffect(() => {
    const raw = localStorage.getItem("products");
    if (!raw) {
      setProducts(SEED);
    } else {
      try {
        setProducts(JSON.parse(raw));
      } catch {
        setProducts(SEED);
      }
    }
  }, []);

  // Persist to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Add
  const addProduct = (data) => {
    setProducts(prev => [...prev, { ...data, id: makeId() }]);
  };

  // Update
  const updateProduct = (id, patch) => {
    setProducts(prev => prev.map(p => (p.id === id ? { ...p, ...patch } : p)));
  };

  // Delete (with simple confirm)
  const deleteProduct = (id) => {
    const item = products.find(p => p.id === id);
    if (window.confirm(`Delete "${item?.name}"?`)) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  // Derived: filtered list
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(p => p.name.toLowerCase().includes(q));
  }, [products, search]);

  // Derived: stats
  const stats = useMemo(() => {
    const totalItems = products.length;
    const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
    const lowStock = products.filter(p => p.quantity < 5).length;
    return { totalItems, totalValue, lowStock };
  }, [products]);

  return (
    <div className="app">
      <Header />

      {/* Stats */}
      <div className="stats">
        <div className="stat">
          <div className="stat-num">{stats.totalItems}</div>
          <div className="stat-label">Total Products</div>
        </div>
        <div className="stat">
          <div className="stat-num">₹{stats.totalValue.toLocaleString()}</div>
          <div className="stat-label">Total Stock Value</div>
        </div>
        <div className="stat">
          <div className="stat-num">{stats.lowStock}</div>
          <div className="stat-label">Low Stock (&lt; 5)</div>
        </div>
      </div>

      {/* Add form */}
      <ProductForm onAdd={addProduct} />

      {/* Search */}
      <div className="toolbar">
        <input
          className="search"
          placeholder="Search products by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <ProductList
        products={filtered}
        onUpdate={updateProduct}
        onDelete={deleteProduct}
      />

      {filtered.length === 0 && (
        <div className="empty">No products match your search.</div>
      )}
    </div>
  );
}
