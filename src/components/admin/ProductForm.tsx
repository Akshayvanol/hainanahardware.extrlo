'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, X, Save, ArrowLeft, ChevronDown, ChevronUp, FolderOpen } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { slugify } from '@/lib/utils'
import { MediaBrowser } from '@/components/admin/MediaBrowser'

interface Category { id: string; name: string; slug: string }

interface SpecColumn { id: string; label: string; order: number }
interface SpecCell { columnId: string; value: string }
interface SpecRow { id: string; order: number; cells: SpecCell[]; imageUrl?: string }

interface ProductFormData {
  name: string
  slug: string
  categoryId: string
  shortDesc: string
  descriptionPoints: string[]
  images: Array<{ url: string; altText: string }>
  specColumns: SpecColumn[]
  specRows: SpecRow[]
  isPublished: boolean
  order: number
  metaTitle: string
  metaDescription: string
}

const emptyForm = (): ProductFormData => ({
  name: '',
  slug: '',
  categoryId: '',
  shortDesc: '',
  descriptionPoints: [''],
  images: [],
  specColumns: [
    { id: 'col_1', label: 'CODE', order: 0 },
    { id: 'col_2', label: 'UNIT', order: 1 },
    { id: 'col_3', label: 'MRP', order: 2 },
  ],
  specRows: [
    { id: 'row_1', order: 0, imageUrl: '', cells: [
      { columnId: 'col_1', value: '' },
      { columnId: 'col_2', value: '' },
      { columnId: 'col_3', value: '' },
    ]},
  ],
  isPublished: true,
  order: 0,
  metaTitle: '',
  metaDescription: '',
})

export function ProductForm({ productId }: { productId?: string }) {
  const router = useRouter()
  const isEdit = !!productId
  const [categories, setCategories] = useState<Category[]>([])
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(isEdit)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [mediaBrowserOpen, setMediaBrowserOpen] = useState(false)
  const [mediaTargetIndex, setMediaTargetIndex] = useState<number | null>(null)
  const [specMediaTargetRowId, setSpecMediaTargetRowId] = useState<string | null>(null)
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null)
  const [form, setForm] = useState<ProductFormData>(emptyForm)

  useEffect(() => {
    fetch('/api/categories').then(r => r.json()).then(data => {
      if (Array.isArray(data)) setCategories(data)
    })
    if (productId) {
      fetch(`/api/products/${productId}`).then(r => r.json()).then(data => {
        if (data && !data.error) {
          setForm({
            name: data.name || '',
            slug: data.slug || '',
            categoryId: data.categoryId || '',
            shortDesc: data.shortDesc || '',
            descriptionPoints: data.descriptionPoints?.map((p: any) => p.text) || [''],
            images: data.images?.map((img: any) => ({ url: img.url, altText: img.altText || '' })) || [],
            specColumns: data.specColumns?.map((col: any) => ({ id: col.id, label: col.label, order: col.order })) || [],
            specRows: data.specRows?.map((row: any) => ({
              id: row.id,
              order: row.order,
              imageUrl: row.imageUrl || '',
              cells: row.cells?.map((cell: any) => ({ columnId: cell.columnId, value: cell.value })) || [],
            })) || [],
            isPublished: data.isPublished ?? true,
            order: data.order || 0,
            metaTitle: data.metaTitle || '',
            metaDescription: data.metaDescription || '',
          })
        }
        setLoading(false)
      }).catch(() => setLoading(false))
    }
  }, [productId])

  function addDescriptionPoint() {
    setForm({ ...form, descriptionPoints: [...form.descriptionPoints, ''] })
  }

  function removeDescriptionPoint(index: number) {
    setForm({ ...form, descriptionPoints: form.descriptionPoints.filter((_, i) => i !== index) })
  }

  function updateDescriptionPoint(index: number, value: string) {
    const points = [...form.descriptionPoints]
    points[index] = value
    setForm({ ...form, descriptionPoints: points })
  }

  function addImage() {
    setForm({ ...form, images: [...form.images, { url: '', altText: '' }] })
  }

  function removeImage(index: number) {
    setForm({ ...form, images: form.images.filter((_, i) => i !== index) })
  }

  function updateImage(index: number, field: 'url' | 'altText', value: string) {
    const images = [...form.images]
    images[index] = { ...images[index], [field]: value }
    setForm({ ...form, images })
  }

  function addColumn() {
    const colId = `col_${Date.now()}`
    setForm({
      ...form,
      specColumns: [...form.specColumns, { id: colId, label: '', order: form.specColumns.length }],
      specRows: form.specRows.map(row => ({
        ...row,
        cells: [...row.cells, { columnId: colId, value: '' }],
      })),
    })
  }

  function removeColumn(colId: string) {
    setForm({
      ...form,
      specColumns: form.specColumns.filter(c => c.id !== colId),
      specRows: form.specRows.map(row => ({
        ...row,
        cells: row.cells.filter(c => c.columnId !== colId),
      })),
    })
  }

  function updateColumnLabel(colId: string, label: string) {
    setForm({
      ...form,
      specColumns: form.specColumns.map(c => c.id === colId ? { ...c, label } : c),
    })
  }

  function addRow() {
    const rowId = `row_${Date.now()}`
    setForm({
      ...form,
      specRows: [...form.specRows, {
        id: rowId,
        order: form.specRows.length,
        imageUrl: '',
        cells: form.specColumns.map(col => ({ columnId: col.id, value: '' })),
      }],
    })
  }

  function removeRow(rowId: string) {
    setForm({ ...form, specRows: form.specRows.filter(r => r.id !== rowId) })
  }

  function updateCell(rowId: string, columnId: string, value: string) {
    setForm({
      ...form,
      specRows: form.specRows.map(row => {
        if (row.id !== rowId) return row
        return {
          ...row,
          cells: row.cells.map(cell =>
            cell.columnId === columnId ? { ...cell, value } : cell
          ),
        }
      }),
    })
  }

  function updateRowImage(rowId: string, url: string) {
    setForm({
      ...form,
      specRows: form.specRows.map(row =>
        row.id === rowId ? { ...row, imageUrl: url } : row
      ),
    })
  }

  function removeRowImage(rowId: string) {
    setForm({
      ...form,
      specRows: form.specRows.map(row =>
        row.id === rowId ? { ...row, imageUrl: '' } : row
      ),
    })
  }

  function moveRow(index: number, direction: 'up' | 'down') {
    const rows = [...form.specRows]
    const newIndex = direction === 'up' ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= rows.length) return
    ;[rows[index], rows[newIndex]] = [rows[newIndex], rows[index]]
    setForm({ ...form, specRows: rows.map((r, i) => ({ ...r, order: i })) })
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.slug.trim()) newErrors.slug = 'Slug is required'
    if (!form.categoryId) newErrors.categoryId = 'Category is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSave() {
    if (!validate()) return
    setSaving(true)
    try {
      const url = isEdit ? `/api/products/${productId}` : '/api/products'
      const method = isEdit ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          descriptionPoints: form.descriptionPoints.filter(p => p.trim()),
          images: form.images.filter(img => img.url.trim()),
          specRows: form.specRows.map((row, i) => ({
            ...row,
            order: i,
            cells: row.cells.map(cell => ({
              columnId: cell.columnId,
              value: cell.value,
            })),
          })),
        }),
      })
      if (res.ok) {
        router.push('/admin/products')
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to save product')
      }
    } catch (error) {
      console.error('Failed to save product:', error)
      alert('Failed to save product')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin w-8 h-8 border-2 border-admin-gold border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <>
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => router.back()} className="p-2 text-admin-text-muted hover:text-admin-text transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-medium text-admin-text">
              {isEdit ? 'Edit Product' : 'Add New Product'}
            </h1>
            <p className="text-admin-text-muted text-sm mt-1">
              {isEdit ? 'Update product details' : 'Create a new product entry'}
            </p>
          </div>
        </div>
        <Button variant="admin-primary" onClick={handleSave} loading={saving}>
          <Save className="w-4 h-4" /> Save Product
        </Button>
      </div>

      <div className="space-y-6">
        <div className="admin-card">
          <h2 className="text-lg font-medium text-admin-text mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Product Name *"
              placeholder="e.g. Avanto-Box 3D Slim Tandem"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value, slug: slugify(e.target.value) })}
              error={errors.name}
              admin
            />
            <Input
              label="Slug *"
              placeholder="product-slug"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              error={errors.slug}
              admin
            />
            <div>
              <label className="admin-label">Category *</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className={`admin-input ${errors.categoryId ? 'border-red-500' : ''}`}
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              {errors.categoryId && <p className="mt-1 text-sm text-red-500">{errors.categoryId}</p>}
            </div>
            <Input
              label="Short Description"
              placeholder="Brief product description"
              value={form.shortDesc}
              onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
              admin
            />
            <Input
              label="Display Order"
              type="number"
              placeholder="0"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
              admin
            />
            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="published"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                className="w-4 h-4 rounded border-admin-border text-admin-gold focus:ring-admin-gold"
              />
              <label htmlFor="published" className="text-sm text-admin-text">Published</label>
            </div>
          </div>
        </div>

        <div className="admin-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-admin-text">Description Points</h2>
            <Button variant="admin-secondary" size="sm" onClick={addDescriptionPoint}>
              <Plus className="w-3 h-3" /> Add Point
            </Button>
          </div>
          <div className="space-y-3">
            {form.descriptionPoints.map((point, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-6 h-10 flex items-center justify-center text-xs text-admin-text-muted font-mono">
                  {i + 1}.
                </span>
                <input
                  type="text"
                  value={point}
                  onChange={(e) => updateDescriptionPoint(i, e.target.value)}
                  placeholder="Enter description point..."
                  className="admin-input flex-1"
                />
                <button
                  onClick={() => removeDescriptionPoint(i)}
                  className="p-2 text-admin-text-muted hover:text-red-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-admin-text">Images</h2>
            <Button variant="admin-secondary" size="sm" onClick={addImage}>
              <Plus className="w-3 h-3" /> Add Image
            </Button>
          </div>
          <div className="space-y-3">
            {form.images.map((img, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-6 h-10 flex items-center justify-center text-xs text-admin-text-muted font-mono">
                  {i + 1}.
                </span>
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={img.url}
                      onChange={(e) => updateImage(i, 'url', e.target.value)}
                      placeholder="Image URL or path"
                      className="admin-input flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => { setMediaTargetIndex(i); setMediaBrowserOpen(true) }}
                      className="p-2 text-admin-text-muted hover:text-admin-gold border border-admin-border rounded-lg hover:border-admin-gold transition-colors flex-shrink-0"
                      title="Browse images"
                    >
                      <FolderOpen className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={img.altText}
                    onChange={(e) => updateImage(i, 'altText', e.target.value)}
                    placeholder="Alt text"
                    className="admin-input"
                  />
                </div>
                {img.url ? (
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-admin-bg flex-shrink-0 border border-admin-border">
                    <img src={img.url} alt="" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-admin-bg flex-shrink-0 border border-dashed border-admin-border flex items-center justify-center">
                    <span className="text-[9px] text-admin-text-muted/40 font-medium text-center leading-tight px-0.5">No img</span>
                  </div>
                )}
                <button
                  onClick={() => removeImage(i)}
                  className="p-2 text-admin-text-muted hover:text-red-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            {form.images.length === 0 && (
              <p className="text-admin-text-muted text-sm text-center py-4">No images added yet.</p>
            )}
          </div>
        </div>
        <MediaBrowser
          isOpen={mediaBrowserOpen}
          onClose={() => { setMediaBrowserOpen(false); setSpecMediaTargetRowId(null) }}
          onSelect={(url) => {
            if (specMediaTargetRowId) {
              updateRowImage(specMediaTargetRowId, url)
            } else if (mediaTargetIndex !== null) {
              updateImage(mediaTargetIndex, 'url', url)
            }
            setMediaBrowserOpen(false)
            setSpecMediaTargetRowId(null)
          }}
        />

        <div className="admin-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-admin-text">Specification Table</h2>
            <div className="flex items-center gap-2">
              <Button variant="admin-secondary" size="sm" onClick={addColumn}>
                <Plus className="w-3 h-3" /> Add Column
              </Button>
              <Button variant="admin-secondary" size="sm" onClick={addRow}>
                <Plus className="w-3 h-3" /> Add Row
              </Button>
            </div>
          </div>

          <p className="text-admin-text-muted text-xs mb-4">
            Define columns (e.g. CODE, SIZE, UNIT, FINISH, MRP) and fill in values per row.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="w-10" />
                  <th className="w-32">
                    <span className="text-xs font-bold uppercase text-admin-text-muted">Image</span>
                  </th>
                  {form.specColumns.map((col) => (
                    <th key={col.id} className="p-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={col.label}
                          onChange={(e) => updateColumnLabel(col.id, e.target.value)}
                          placeholder="Column name"
                          className="admin-input text-xs font-bold uppercase"
                        />
                        <button
                          onClick={() => removeColumn(col.id)}
                          className="p-1 text-admin-text-muted hover:text-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    </th>
                  ))}
                  <th className="w-16" />
                </tr>
              </thead>
              <tbody>
                {form.specRows.map((row, rowIndex) => (
                  <tr key={row.id} className="border-t border-admin-border">
                    <td className="p-2">
                      <div className="flex flex-col items-center gap-1">
                        <button onClick={() => moveRow(rowIndex, 'up')} className="text-admin-text-muted hover:text-admin-gold">
                          <ChevronUp className="w-3 h-3" />
                        </button>
                        <span className="text-[10px] text-admin-text-muted font-mono">{rowIndex + 1}</span>
                        <button onClick={() => moveRow(rowIndex, 'down')} className="text-admin-text-muted hover:text-admin-gold">
                          <ChevronDown className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                    <td className="p-2">
                      <div className="flex items-center gap-1.5">
                        {row.imageUrl ? (
                          <div className="relative group">
                            <button
                              type="button"
                              onClick={() => setPreviewImageUrl(row.imageUrl!)}
                              className="w-10 h-10 rounded-lg overflow-hidden bg-admin-bg border border-admin-border flex-shrink-0 relative group cursor-pointer hover:border-admin-gold transition-colors"
                              title="Click to view larger"
                            >
                              <img src={row.imageUrl} alt="" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                                <svg className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                </svg>
                              </div>
                            </button>
                            <button
                              onClick={() => removeRowImage(row.id)}
                              className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-admin-bg border border-dashed border-admin-border flex-shrink-0 flex items-center justify-center">
                            <span className="text-[8px] text-admin-text-muted/40 font-medium text-center leading-tight px-0.5">No img</span>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => { setSpecMediaTargetRowId(row.id); setMediaBrowserOpen(true) }}
                          className="p-2 text-admin-text-muted hover:text-admin-gold border border-admin-border rounded-lg hover:border-admin-gold hover:bg-admin-bg transition-colors flex-shrink-0"
                          title="Browse images"
                        >
                          <FolderOpen className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    {form.specColumns.map((col) => {
                      const cell = row.cells.find(c => c.columnId === col.id)
                      return (
                        <td key={col.id} className="p-2">
                          <input
                            type="text"
                            value={cell?.value || ''}
                            onChange={(e) => updateCell(row.id, col.id, e.target.value)}
                            placeholder="—"
                            className="admin-input text-sm"
                          />
                        </td>
                      )
                    })}
                    <td className="p-2">
                      <button
                        onClick={() => removeRow(row.id)}
                        className="p-1.5 text-admin-text-muted hover:text-red-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {form.specColumns.length > 0 && form.specRows.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-admin-text mb-3">Preview</h3>
              <div className="overflow-x-auto border border-admin-border rounded-lg">
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      <th className="px-4 py-2 bg-admin-bg text-left text-xs font-bold uppercase text-admin-text-muted border-b border-admin-border w-16">Image</th>
                      {form.specColumns.map((col) => (
                        <th key={col.id} className="px-4 py-2 bg-admin-bg text-left text-xs font-bold uppercase text-admin-text-muted border-b border-admin-border">
                          {col.label || '—'}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {form.specRows.map((row, i) => (
                      <tr key={row.id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-4 py-2 border-b border-admin-border">
                          {row.imageUrl ? (
                            <div className="w-10 h-10 rounded overflow-hidden border border-admin-border">
                              <img src={row.imageUrl} alt="" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
                            </div>
                          ) : (
                            <span className="text-admin-text-muted/40 text-xs">—</span>
                          )}
                        </td>
                        {form.specColumns.map((col) => {
                          const cell = row.cells.find(c => c.columnId === col.id)
                          return (
                            <td key={col.id} className="px-4 py-2 border-b border-admin-border text-admin-text">
                              {cell?.value || '—'}
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="admin-card">
          <h2 className="text-lg font-medium text-admin-text mb-4">SEO</h2>
          <div className="space-y-4">
            <Input
              label="Meta Title"
              placeholder="SEO title for this product"
              value={form.metaTitle}
              onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
              admin
            />
            <Textarea
              label="Meta Description"
              placeholder="SEO description for this product"
              value={form.metaDescription}
              onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
              admin
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 pb-8">
          <Button variant="admin-secondary" onClick={() => router.back()}>Cancel</Button>
          <Button variant="admin-primary" onClick={handleSave} loading={saving}>
            <Save className="w-4 h-4" /> Save Product
          </Button>
        </div>
      </div>

    </div>

      {previewImageUrl && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setPreviewImageUrl(null)}
        >
          <div className="relative max-w-3xl max-h-[90vh] bg-white rounded-xl overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setPreviewImageUrl(null)}
              className="absolute top-3 right-3 z-10 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={previewImageUrl}
              alt=""
              className="max-w-full max-h-[90vh] object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
