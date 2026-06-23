'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Eye, EyeOff, Package, Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

interface Product {
  id: string
  name: string
  slug: string
  isPublished: boolean
  order: number
  category: { name: string; slug: string }
  images: Array<{ url: string }>
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [categories, setCategories] = useState<Array<{ id: string; name: string; slug: string }>>([])

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [])

  async function fetchProducts() {
    try {
      const res = await fetch('/api/products')
      const data = await res.json()
      setProducts(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setLoading(false)
    }
  }

  async function fetchCategories() {
    try {
      const res = await fetch('/api/categories')
      const data = await res.json()
      setCategories(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this product?')) return
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' })
      if (res.ok) fetchProducts()
    } catch (error) {
      console.error('Failed to delete product:', error)
    }
  }

  async function togglePublish(id: string, current: boolean) {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !current }),
      })
      if (res.ok) fetchProducts()
    } catch (error) {
      console.error('Failed to toggle publish:', error)
    }
  }

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCategory = !filterCategory || p.category.slug === filterCategory
    return matchSearch && matchCategory
  })

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-medium text-admin-text">Products</h1>
          <p className="text-admin-text-muted text-sm mt-1">Manage your product catalog</p>
        </div>
        <Link href="/admin/products/new" className="admin-btn-primary">
          <Plus className="w-4 h-4" /> Add Product
        </Link>
      </div>

      <div className="admin-card mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-admin-text-muted" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="admin-input pl-10"
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="admin-input w-full sm:w-48"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="admin-card">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-admin-gold border-t-transparent rounded-full mx-auto" />
            <p className="text-admin-text-muted text-sm mt-3">Loading products...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-admin-text-muted mx-auto mb-3" />
            <p className="text-admin-text-muted">
              {products.length === 0 ? 'No products yet. Create your first product.' : 'No products match your search.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                  <tr className="border-b border-admin-border">
                    <th className="text-left text-xs font-medium text-admin-text-muted uppercase tracking-wider py-3 px-4">Image</th>
                    <th className="text-left text-xs font-medium text-admin-text-muted uppercase tracking-wider py-3 px-4">Product</th>
                    <th className="text-left text-xs font-medium text-admin-text-muted uppercase tracking-wider py-3 px-4">Category</th>
                    <th className="text-left text-xs font-medium text-admin-text-muted uppercase tracking-wider py-3 px-4">Status</th>
                    <th className="text-right text-xs font-medium text-admin-text-muted uppercase tracking-wider py-3 px-4">Actions</th>
                  </tr>
              </thead>
              <tbody>
                {filtered.map((product) => (
                  <tr key={product.id} className="border-b border-admin-border hover:bg-admin-bg/50">
                    <td className="py-3 px-4">
                      <div className="w-14 h-14 bg-admin-bg rounded-lg overflow-hidden border border-admin-border">
                        {product.images[0]?.url ? (
                          <img src={product.images[0].url} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-0.5">
                            <Package className="w-4 h-4 text-admin-text-muted" />
                            <span className="text-[9px] text-admin-text-muted/60 font-medium">No img</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <span className="text-sm text-admin-text font-medium">{product.name}</span>
                        <span className="block text-xs text-admin-text-muted">{product.slug}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-admin-text-muted">{product.category.name}</span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => togglePublish(product.id, product.isPublished)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          product.isPublished
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {product.isPublished ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {product.isPublished ? 'Published' : 'Draft'}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/products/${product.id}/edit`}
                          className="p-1.5 text-admin-text-muted hover:text-admin-gold transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <a
                          href={`/products/${product.category.slug}/${product.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-admin-text-muted hover:text-blue-600 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-1.5 text-admin-text-muted hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}