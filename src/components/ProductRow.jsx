import React, { useState } from "react";

export default function ProductRow({ product, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({
    name: product.name,
    price: product.price,
    quantity: product.quantity,
  });

  const save = () => {
    if (!draft.name || draft.price < 0 || draft.quantity < 0) return;
    onUpdate(product.id, {
      name: draft.name.trim(),
      price: Number(draft.price),
      quantity: Number(draft.quantity),
    });
    setEditing(false);
  };

  return (
    <tr className={product.quantity < 5 ? "low-row" : ""}>
      <td>
        {editing ? (
          <input
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          />
        ) : (
          <div className="name-cell">
            {product.name}
            {product.quantity < 5 && (
              <span className="pill danger">Low Stock</span>
            )}
          </div>
        )}
      </td>
      <td>
        {editing ? (
          <input
            type="number"
            min="0"
            value={draft.price}
            onChange={(e) => setDraft({ ...draft, price: e.target.value })}
          />
        ) : (
          `₹${product.price.toLocaleString()}`
        )}
      </td>
      <td>
        {editing ? (
          <input
            type="number"
            min="0"
            value={draft.quantity}
            onChange={(e) => setDraft({ ...draft, quantity: e.target.value })}
          />
        ) : (
          product.quantity
        )}
      </td>
      <td>
        {editing ? (
          <>
            <button className="btn primary" onClick={save}>Save</button>
            <button className="btn ghost" onClick={() => setEditing(false)}>Cancel</button>
          </>
        ) : (
          <>
            <button className="btn primary" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn danger" onClick={() => onDelete(product.id)}>Delete</button>
          </>
        )}
      </td>
    </tr>
  );
}
