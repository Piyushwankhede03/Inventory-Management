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
    <tr>
      <td>
        {editing ? (
          <input
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          />
        ) : (
          <div>
            {product.name}
            {product.quantity < 5 && (
              <span className="danger">Low Stock</span>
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
            <button className="save" onClick={save}>Save</button>
            <button className="cancel" onClick={() => setEditing(false)}>Cancel</button>
          </>
        ) : (
          <>
            <button className="edit" onClick={() => setEditing(true)}>Edit</button>
            <button className="delete" onClick={() => onDelete(product.id)}>Delete</button>
          </>
        )}
      </td>
    </tr>
  );
}
