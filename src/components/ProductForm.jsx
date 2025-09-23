import React, { useState } from "react";

export default function ProductForm({ onAdd }) {
  const [form, setForm] = useState({ name: "", price: "", quantity: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.quantity) return;

    onAdd({
      name: form.name.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity),
    });

    setForm({ name: "", price: "", quantity: "" }); // Reset form
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Product name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="price"
        type="number"
        placeholder="Price"
        min="0"
        value={form.price}
        onChange={handleChange}
      />
      <input
        name="quantity"
        type="number"
        placeholder="Quantity"
        min="0"
        value={form.quantity}
        onChange={handleChange}
      />
      <button type="submit">Add Product</button>
    </form>
  );
}
