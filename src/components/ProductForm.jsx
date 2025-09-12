import React from 'react'

export default function ProductForm({ value, onChange, onSubmit, onCancel, isEditing }) {
  function update(field, val) { onChange({ ...value, [field]: val }) }

  function handleSubmit(e) {
    e.preventDefault()
    const price = Number(value.price)
    const qty = Number(value.quantity)
    if (!value.title.trim()) return alert('Title is required')
    if (!value.author.trim()) return alert('Author is required')
    if (!value.category.trim()) return alert('Category is required')
    if (isNaN(price) || price < 0) return alert('Price must be a non-negative number')
    if (isNaN(qty) || !Number.isInteger(qty) || qty < 0) return alert('Quantity must be a non-negative integer')

    onSubmit({ title: value.title.trim(), author: value.author.trim(), category: value.category.trim(), price, quantity: qty })
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="title">Book title</label>
        <input id="title" type="text" value={value.title} onChange={e => update('title', e.target.value)} placeholder="e.g., The Pragmatic Programmer" />
      </div>
      <div className="field">
        <label htmlFor="author">Author</label>
        <input id="author" type="text" value={value.author} onChange={e => update('author', e.target.value)} placeholder="e.g., Andrew Hunt" />
      </div>
      <div className="field">
        <label htmlFor="category">Category</label>
        <input id="category" type="text" value={value.category} onChange={e => update('category', e.target.value)} placeholder="e.g., Programming" />
      </div>
      <div className="field">
        <label htmlFor="price">Price</label>
        <input id="price" type="number" step="0.01" min="0" value={value.price} onChange={e => update('price', e.target.value)} placeholder="e.g., 29.99" />
      </div>
      <div className="field">
        <label htmlFor="quantity">Quantity</label>
        <input id="quantity" type="number" step="1" min="0" value={value.quantity} onChange={e => update('quantity', e.target.value)} placeholder="e.g., 10" />
      </div>
      <div style={{ display: 'flex', gap: '.5rem' }}>
        <button className="btn" type="submit">{isEditing ? 'Update' : 'Add'} product</button>
        {isEditing && <button className="btn ghost" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
