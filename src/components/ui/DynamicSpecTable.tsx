'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface SpecColumn {
  id: string
  label: string
  order: number
}

interface SpecRow {
  id: string
  order: number
  cells: Array<{ id: string; columnId: string; value: string }>
  imageUrl?: string
}

interface DynamicSpecTableProps {
  columns: SpecColumn[]
  rows: SpecRow[]
}

export function DynamicSpecTable({ columns, rows }: DynamicSpecTableProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const sortedColumns = [...columns].sort((a, b) => a.order - b.order)
  const sortedRows = [...rows].sort((a, b) => a.order - b.order)
  const hasImages = sortedRows.some(row => row.imageUrl)

  if (sortedColumns.length === 0) {
    return <p className="text-gray text-sm">No specifications available for this product.</p>
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-full overflow-x-auto"
      >
        <table className="w-full border-collapse min-w-[500px]">
          <thead>
            <tr>
              {hasImages && (
                <th className="px-4 py-3 bg-gold/10 border border-gold/20 text-gold text-xs tracking-[0.15em] uppercase font-medium text-left w-20">
                  Image
                </th>
              )}
              {sortedColumns.map((col, i) => (
                <th
                  key={col.id}
                  className="px-4 py-3 bg-gold/10 border border-gold/20 text-gold text-xs tracking-[0.15em] uppercase font-medium text-left"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row, rowIndex) => (
              <tr
                key={row.id}
                className={rowIndex % 2 === 0 ? 'bg-charcoal/50' : 'bg-charcoal'}
              >
                {hasImages && (
                  <td className="px-4 py-3 border border-gold/10 text-white/80 text-sm">
                    {row.imageUrl ? (
                      <button
                        type="button"
                        onClick={() => setPreviewUrl(row.imageUrl!)}
                        className="w-14 h-14 rounded-lg overflow-hidden border border-gold/20 cursor-pointer relative group hover:border-gold transition-colors"
                        title="Click to view larger"
                      >
                        <img src={row.imageUrl} alt="" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                          <svg className="w-5 h-5 text-gold opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                          </svg>
                        </div>
                      </button>
                    ) : (
                      <span className="text-white/30 text-xs">—</span>
                    )}
                  </td>
                )}
                {sortedColumns.map((col) => {
                  const cell = row.cells.find((c) => c.columnId === col.id)
                  return (
                    <td
                      key={col.id}
                      className="px-4 py-3 border border-gold/10 text-white/80 text-sm"
                    >
                      {cell?.value || '—'}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {previewUrl && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setPreviewUrl(null)}
        >
          <div className="relative max-w-3xl max-h-[90vh]" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setPreviewUrl(null)}
              className="absolute -top-3 -right-3 z-10 w-9 h-9 bg-black/70 hover:bg-black text-white border border-gold/30 rounded-full flex items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img
              src={previewUrl}
              alt=""
              className="max-w-full max-h-[85vh] rounded-lg"
            />
          </div>
        </div>
      )}
    </>
  )
}
