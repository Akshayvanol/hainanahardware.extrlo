'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Mail, Phone, Clock, CheckCircle, AlertCircle, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface QuoteRequest {
  id: string
  name: string
  email: string
  phone: string
  message: string | null
  status: string
  createdAt: string
  product: { id: string; name: string; slug: string } | null
}

export default function AdminQuotesPage() {
  const [quotes, setQuotes] = useState<QuoteRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchQuotes()
  }, [])

  async function fetchQuotes() {
    try {
      const res = await fetch('/api/quotes')
      const data = await res.json()
      setQuotes(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch quotes:', error)
    } finally {
      setLoading(false)
    }
  }

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch(`/api/quotes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (res.ok) fetchQuotes()
    } catch (error) {
      console.error('Failed to update status:', error)
    }
  }

  function exportCSV() {
    const headers = ['Name', 'Email', 'Phone', 'Message', 'Status', 'Date']
    const rows = quotes.map(q => [q.name, q.email, q.phone, q.message || '', q.status, new Date(q.createdAt).toLocaleDateString()])
    const csv = [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `quote-requests-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const filtered = filter === 'all' ? quotes : quotes.filter(q => q.status === filter)

  const stats = {
    total: quotes.length,
    new: quotes.filter(q => q.status === 'new').length,
    contacted: quotes.filter(q => q.status === 'contacted').length,
    closed: quotes.filter(q => q.status === 'closed').length,
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-medium text-admin-text">Quote Requests</h1>
          <p className="text-admin-text-muted text-sm mt-1">Manage incoming inquiries</p>
        </div>
        <Button variant="admin-secondary" onClick={exportCSV}>
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total', value: stats.total, color: 'bg-blue-50 text-blue-600' },
          { label: 'New', value: stats.new, color: 'bg-yellow-50 text-yellow-600' },
          { label: 'Contacted', value: stats.contacted, color: 'bg-purple-50 text-purple-600' },
          { label: 'Closed', value: stats.closed, color: 'bg-green-50 text-green-600' },
        ].map((stat) => (
          <div key={stat.label} className="admin-card p-4">
            <p className="text-admin-text-muted text-xs">{stat.label}</p>
            <p className="text-2xl font-medium text-admin-text mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 mb-6">
        {['all', 'new', 'contacted', 'closed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${
              filter === f
                ? 'bg-admin-gold text-black font-medium'
                : 'bg-admin-card border border-admin-border text-admin-text-muted hover:text-admin-text'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="admin-card">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-admin-gold border-t-transparent rounded-full mx-auto" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare className="w-12 h-12 text-admin-text-muted mx-auto mb-3" />
            <p className="text-admin-text-muted">No quote requests found.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((quote) => (
              <motion.div
                key={quote.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 border border-admin-border rounded-lg hover:border-admin-gold/30 transition-colors"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-sm font-medium text-admin-text">{quote.name}</h3>
                      <span className={`admin-badge ${
                        quote.status === 'new' ? 'admin-badge-new' :
                        quote.status === 'contacted' ? 'admin-badge-contacted' :
                        'admin-badge-closed'
                      }`}>
                        {quote.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-admin-text-muted">
                      <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{quote.email}</span>
                      <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{quote.phone}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(quote.createdAt).toLocaleDateString()}</span>
                    </div>
                    {quote.message && (
                      <p className="text-sm text-admin-text mt-2 bg-admin-bg p-3 rounded">{quote.message}</p>
                    )}
                    {quote.product && (
                      <p className="text-xs text-admin-text-muted mt-2">Product: {quote.product.name}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={quote.status}
                      onChange={(e) => updateStatus(quote.id, e.target.value)}
                      className="admin-input text-xs py-1.5 w-32"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}