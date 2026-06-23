'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, GripVertical, FolderOpen } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { slugify } from '@/lib/utils'

interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  order: number
  _count?: { products: number }
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [form, setForm] = useState({ name: '', slug: '', description: '', order: 0 })

  useEffect(() => {
    fetchCategories()
  }, [])

  async function fetchCategories() {
    try {
      const res = await fetch('/api/categories')
      const data = await res.json()
      setCategories(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSave() {
    try {
      const method = editingId ? 'PUT' : 'POST'
      const url = editingId ? `/api/categories/${editingId}` : '/api/categories'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setForm({ name: '', slug: '', description: '', order: 0 })
        setEditingId(null)
        setShowAddForm(false)
        fetchCategories()
      }
    } catch (error) {
      console.error('Failed to save category:', error)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this category?')) return
    try {
      const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' })
      if (res.ok) fetchCategories()
    } catch (error) {
      console.error('Failed to delete category:', error)
    }
  }

  function startEdit(cat: Category) {
    setForm({ name: cat.name, slug: cat.slug, description: cat.description || '', order: cat.order })
    setEditingId(cat.id)
    setShowAddForm(true)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-medium text-admin-text">Categories</h1>
          <p className="text-admin-text-muted text-sm mt-1">Manage your product categories</p>
        </div>
        <Button
          variant="admin-primary"
          onClick={() => { setForm({ name: '', slug: '', description: '', order: 0 }); setEditingId(null); setShowAddForm(true) }}
        >
          <Plus className="w-4 h-4" /> Add Category
        </Button>
      </div>

      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="admin-card mb-6"
        >
          <h3 className="text-lg font-medium text-admin-text mb-4">{editingId ? 'Edit Category' : 'Add Category'}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Name"
              placeholder="Category name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value, slug: slugify(e.target.value) })}
              admin
            />
            <Input
              label="Slug"
              placeholder="category-slug"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              admin
            />
            <Input
              label="Description"
              placeholder="Short description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              admin
            />
            <Input
              label="Order"
              type="number"
              placeholder="0"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
              admin
            />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <Button variant="admin-primary" onClick={handleSave}>
              {editingId ? 'Update' : 'Create'} Category
            </Button>
            <Button variant="admin-secondary" onClick={() => { setShowAddForm(false); setEditingId(null) }}>
              Cancel
            </Button>
          </div>
        </motion.div>
      )}

      <div className="admin-card">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-admin-gold border-t-transparent rounded-full mx-auto" />
            <p className="text-admin-text-muted text-sm mt-3">Loading categories...</p>
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-12">
            <FolderOpen className="w-12 h-12 text-admin-text-muted mx-auto mb-3" />
            <p className="text-admin-text-muted">No categories yet. Create your first category.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-admin-border">
                  <th className="text-left text-xs font-medium text-admin-text-muted uppercase tracking-wider py-3 px-4">Name</th>
                  <th className="text-left text-xs font-medium text-admin-text-muted uppercase tracking-wider py-3 px-4">Slug</th>
                  <th className="text-left text-xs font-medium text-admin-text-muted uppercase tracking-wider py-3 px-4">Products</th>
                  <th className="text-left text-xs font-medium text-admin-text-muted uppercase tracking-wider py-3 px-4">Order</th>
                  <th className="text-right text-xs font-medium text-admin-text-muted uppercase tracking-wider py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr key={cat.id} className="border-b border-admin-border hover:bg-admin-bg/50">
                    <td className="py-3 px-4">
                      <span className="text-sm text-admin-text font-medium">{cat.name}</span>
                    </td>
                    <td className="py-3 px-4">
                      <code className="text-xs bg-admin-bg px-2 py-1 rounded text-admin-text-muted">{cat.slug}</code>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-admin-text-muted">{cat._count?.products || 0}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-admin-text-muted">{cat.order}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => startEdit(cat)} className="p-1.5 text-admin-text-muted hover:text-admin-gold transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(cat.id)} className="p-1.5 text-admin-text-muted hover:text-red-600 transition-colors">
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