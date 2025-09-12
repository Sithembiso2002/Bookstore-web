import React from 'react'

export default function ProductTable({ items, onEdit, onDelete }) {
  if (!items.length) return <p className="muted">No items yet. Add something above.</p>

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Value</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map(it => (
            <tr key={it.id}>
              <td>{it.title}</td>
              <td>{it.author}</td>
              <td>{it.category}</td>
              <td>${Number(it.price).toFixed(2)}</td>
              <td>{it.quantity}</td>
              <td>${(Number(it.price) * Number(it.quantity)).toFixed(2)}</td>
              <td>
                <div className="row-actions">
                  <button className="btn ghost" onClick={() => onEdit(it.id)}>Edit</button>
                  <button className="btn ghost" onClick={() => onDelete(it.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
