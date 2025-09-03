import React from "react";
import ProductRow from "./ProductRow";

export default function ProductList({ products, onUpdate, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th style={{ width: "35%" }}>Name</th>
            <th style={{ width: "20%" }}>Price (₹)</th>
            <th style={{ width: "20%" }}>Quantity</th>
            <th style={{ width: "25%" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <ProductRow
              key={p.id}
              product={p}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
