import React, { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function Dashboard({ items, totals }) {
  const data = useMemo(() => {
    const sorted = [...items].sort((a,b) => Number(b.quantity) - Number(a.quantity))
    return sorted.slice(0,8).map(i => ({ name: i.title.slice(0,16), qty: Number(i.quantity) }))
  }, [items])

  return (
    <div>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '.6rem', flexWrap: 'wrap' }}>
        <Stat label="Total items" value={String(items.length)} />
        <Stat label="Total quantity" value={String(totals.totalQty)} />
        <Stat label="Inventory value" value={`$${totals.totalVal.toFixed(2)}`} />
      </div>
      <div style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="qty" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="card" style={{ padding: '.6rem .8rem' }}>
      <div className="muted" style={{ fontSize: '.9rem' }}>{label}</div>
      <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>{value}</div>
    </div>
  )
}
