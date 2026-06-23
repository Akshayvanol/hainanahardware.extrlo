'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Package, FolderOpen, MessageSquare, TrendingUp, Plus, ArrowRight } from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, categories: 0, quotes: 0, newQuotes: 0 })

  useEffect(() => {
    async function fetchStats() {
      try {
        const [products, categories, quotes] = await Promise.all([
          fetch('/api/products').then(r => r.json()),
          fetch('/api/categories').then(r => r.json()),
          fetch('/api/quotes').then(r => r.json()),
        ])
        setStats({
          products: Array.isArray(products) ? products.length : 0,
          categories: Array.isArray(categories) ? categories.length : 0,
          quotes: Array.isArray(quotes) ? quotes.length : 0,
          newQuotes: Array.isArray(quotes) ? quotes.filter((q: any) => q.status === 'new').length : 0,
        })
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      }
    }
    fetchStats()
  }, [])

  const statCards = [
    { label: 'Total Products', value: stats.products, icon: Package, color: 'bg-blue-50 text-blue-600', href: '/admin/products' },
    { label: 'Categories', value: stats.categories, icon: FolderOpen, color: 'bg-green-50 text-green-600', href: '/admin/categories' },
    { label: 'Quote Requests', value: stats.quotes, icon: MessageSquare, color: 'bg-purple-50 text-purple-600', href: '/admin/quotes' },
    { label: 'New Inquiries', value: stats.newQuotes, icon: TrendingUp, color: 'bg-yellow-50 text-yellow-600', href: '/admin/quotes' },
  ]

  const quickActions = [
    { label: 'Add New Product', href: '/admin/products/new', icon: Plus },
    { label: 'Add Category', href: '/admin/categories', icon: FolderOpen },
    { label: 'View Quotes', href: '/admin/quotes', icon: MessageSquare },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-medium text-admin-text">Dashboard</h1>
        <p className="text-admin-text-muted text-sm mt-1">Welcome to HAINAN Admin Panel</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link href={stat.href} className="admin-card block hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-admin-text-muted text-sm">{stat.label}</p>
                  <p className="text-3xl font-medium text-admin-text mt-1">{stat.value}</p>
                </div>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="admin-card">
        <h2 className="text-lg font-medium text-admin-text mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="flex items-center gap-3 p-4 border border-admin-border rounded-lg hover:border-admin-gold hover:bg-admin-gold/5 transition-all group"
            >
              <action.icon className="w-5 h-5 text-admin-text-muted group-hover:text-admin-gold transition-colors" />
              <span className="text-sm text-admin-text group-hover:text-admin-gold transition-colors">{action.label}</span>
              <ArrowRight className="w-4 h-4 text-admin-text-muted ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}