import React, { useEffect, useMemo, useState } from 'react'
import Dashboard from './components/Dashboard.jsx'
import ProductForm from './components/ProductForm.jsx'
import ProductTable from './components/ProductTable.jsx'

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}
const STORAGE_KEY = 'bookstore_inventory_v1'

function emptyForm() {
  return { id: '', title: '', author: '', category: '', price: '', quantity: '' }
}

export default function BookstoreInventoryApp() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(emptyForm())
  const [editingId, setEditingId] = useState(null)
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortDir, setSortDir] = useState('desc')

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try { setItems(Array.isArray(JSON.parse(raw)) ? JSON.parse(raw) : []) } catch { setItems([]) }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  function handleSubmit(data) {
    if (editingId) {
      setItems(prev => prev.map(it => it.id === editingId ? { ...it, ...data } : it))
      setEditingId(null)
    } else {
      setItems(prev => [{ ...data, id: uid(), createdAt: Date.now() }, ...prev])
    }
    setForm(emptyForm())
  }

  function handleEdit(id) {
    const item = items.find(i => i.id === id)
    if (!item) return
    setEditingId(id)
    setForm({ id, title: item.title, author: item.author, category: item.category, price: item.price, quantity: item.quantity })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleDelete(id) {
    if (!confirm('Delete this item?')) return
    setItems(prev => prev.filter(i => i.id !== id))
    if (editingId === id) { setEditingId(null); setForm(emptyForm()) }
  }

  const filtered = useMemo(() => {
    let out = items
    if (query.trim()) {
      const q = query.toLowerCase()
      out = out.filter(i => i.title.toLowerCase().includes(q) || i.author.toLowerCase().includes(q) || i.category.toLowerCase().includes(q))
    }
    if (categoryFilter) out = out.filter(i => i.category === categoryFilter)
    const dir = sortDir === 'asc' ? 1 : -1
    out = [...out].sort((a,b) => {
      if (sortBy === 'price' || sortBy === 'quantity') return (Number(a[sortBy]) - Number(b[sortBy])) * dir
      return ((a[sortBy] ?? 0) - (b[sortBy] ?? 0)) * dir
    })
    return out
  }, [items, query, categoryFilter, sortBy, sortDir])

  const totals = useMemo(() => {
    const totalQty = items.reduce((s, i) => s + Number(i.quantity || 0), 0)
    const totalVal = items.reduce((s, i) => s + Number(i.quantity || 0) * Number(i.price || 0), 0)
    return { totalQty, totalVal }
  }, [items])

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#"><span className="dot" aria-hidden="true"></span> Bookstore Inventory</a>
          <small className="muted">LocalStorage • React 18</small>
        </div>
      </header>

      <main className="container">
        <div className="grid">
          <section className="card">
            <h2 className="h">Add / Update Product</h2>
            <ProductForm
              value={form}
              onChange={setForm}
              onSubmit={handleSubmit}
              onCancel={() => { setEditingId(null); setForm(emptyForm()) }}
              isEditing={Boolean(editingId)}
            />
          </section>

          <section className="card">
            <h2 className="h">Dashboard</h2>
            <Dashboard items={items} totals={totals} />
          </section>
        </div>

        <section className="card" style={{ marginTop: '1rem' }}>
          <h2 className="h">Inventory</h2>

          <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginBottom: '.6rem' }}>
            <input type="text" placeholder="Search title/author/category…" value={query} onChange={e => setQuery(e.target.value)} />
            <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
              <option value="">All categories</option>
              {[...new Set(items.map(i => i.category).filter(Boolean))].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="createdAt">Sort by created</option>
              <option value="price">Sort by price</option>
              <option value="quantity">Sort by quantity</option>
            </select>
            <select value={sortDir} onChange={e => setSortDir(e.target.value)}>
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </select>
            <button className="btn ghost" onClick={() => { setQuery(''); setCategoryFilter(''); setSortBy('createdAt'); setSortDir('desc') }}>Reset</button>
          </div>

          <ProductTable items={filtered} onEdit={handleEdit} onDelete={handleDelete} />
        </section>
      </main>

      <footer className="container footer">
        <small>&copy; {new Date().getFullYear()} — Bookstore Inventory (student project)</small>
      </footer>
    </>
  )
}
