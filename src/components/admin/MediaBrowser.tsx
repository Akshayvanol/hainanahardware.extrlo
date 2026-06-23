'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Search, Upload, ImageIcon, Folder } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const PAGE_SIZE = 80

interface MediaBrowserProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (url: string) => void
}

export function MediaBrowser({ isOpen, onClose, onSelect }: MediaBrowserProps) {
  const [allImages, setAllImages] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [uploading, setUploading] = useState(false)
  const [page, setPage] = useState(1)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      setLoading(true)
      setPage(1)
      fetch('/api/media')
        .then(r => r.json())
        .then(data => {
          if (data.images) setAllImages(data.images)
          setLoading(false)
        })
        .catch(() => setLoading(false))
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || loading) return
    const el = sentinelRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setPage(prev => prev + 1)
        }
      },
      { root: scrollRef.current, rootMargin: '400px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [isOpen, loading])

  async function handleUpload(file: File) {
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (data.url) {
        setAllImages(prev => [data.url, ...prev])
        onSelect(data.url)
        onClose()
      }
    } catch (e) {
      console.error('Upload failed:', e)
    } finally {
      setUploading(false)
    }
  }

  const filtered = allImages.filter(p => p.toLowerCase().includes(search.toLowerCase()))
  const visibleCount = Math.min(page * PAGE_SIZE, filtered.length)
  const hasMore = visibleCount < filtered.length

  const groupByFolder = useCallback((paths: string[]) => {
    const groups: { name: string | null; items: string[] }[] = []
    const root: string[] = []
    const folders: Record<string, string[]> = {}
    for (const p of paths) {
      const parts = p.split('/').filter(Boolean)
      if (parts.length <= 1) {
        root.push(p)
      } else {
        const folder = parts.slice(0, -1).join('/')
        if (!folders[folder]) folders[folder] = []
        folders[folder].push(p)
      }
    }
    if (root.length) groups.push({ name: null, items: root })
    for (const [name, items] of Object.entries(folders)) {
      groups.push({ name, items })
    }
    return groups
  }, [])

  const groups = groupByFolder(filtered.slice(0, visibleCount))

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Media Browser</h2>
              <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3 p-4 border-b border-gray-200">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search images..."
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1) }}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-admin-gold focus:border-transparent"
                />
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => {
                  const file = e.target.files?.[0]
                  if (file) handleUpload(file)
                }}
              />
              <Button
                variant="admin-primary"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                loading={uploading}
              >
                <Upload className="w-4 h-4" /> Upload
              </Button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4">
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="animate-spin w-8 h-8 border-2 border-admin-gold border-t-transparent rounded-full" />
                </div>
              ) : filtered.length === 0 ? (
                <div className="text-center py-20">
                  <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">No images found</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
                    {groups.map(group => (
                      <div key={group.name || '__root__'} className={group.name ? 'col-span-full' : 'contents'}>
                        {group.name && (
                          <div className="col-span-full pt-3 pb-1.5 first:pt-0">
                            <p className="text-xs text-gray-400 font-medium flex items-center gap-1.5">
                              <Folder className="w-3 h-3" /> {group.name}
                            </p>
                          </div>
                        )}
                        <div className={group.name ? 'grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-2.5 col-span-full' : 'contents'}>
                          {group.items.map(p => (
                            <ImageThumb
                              key={p}
                              src={p}
                              onClick={() => { onSelect(p); onClose() }}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  {hasMore && (
                    <div ref={sentinelRef} className="flex items-center justify-center py-6">
                      <div className="animate-spin w-6 h-6 border-2 border-admin-gold border-t-transparent rounded-full" />
                    </div>
                  )}
                  {!hasMore && filtered.length > 0 && (
                    <p className="text-center text-xs text-gray-400 py-4">
                      {filtered.length} image{filtered.length !== 1 ? 's' : ''}
                    </p>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ImageThumb({ src, onClick }: { src: string; onClick: () => void }) {
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLButtonElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <button
      ref={ref}
      onClick={onClick}
      className="group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border border-gray-200 hover:border-admin-gold hover:shadow-md transition-all"
    >
      {visible ? (
        <>
          {!loaded && (
            <div className="absolute inset-0 bg-gray-100 animate-pulse" />
          )}
          <img
            src={src}
            alt=""
            loading="lazy"
            onLoad={() => setLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gray-100" />
      )}
    </button>
  )
}
