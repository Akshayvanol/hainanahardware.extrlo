'use client'

import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Save, Upload, ImageIcon, X, Type } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { fontOptions, defaultFont } from '@/lib/fonts'

export default function AdminSettingsPage() {
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [settings, setSettings] = useState({
    contactEmail: '',
    contactPhone: '',
    contactAddress: '',
    facebookUrl: '',
    instagramUrl: '',
    linkedinUrl: '',
    youtubeUrl: '',
    catalogueFileUrl: '',
    journeyBgImage: '',
    siteFont: '',
  })

  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(data => {
        if (data && !data.error) setSettings(data)
      })
      .catch(() => {})
  }, [])

  async function handleSave() {
    setSaving(true)
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      if (res.ok) {
        alert('Settings saved successfully!')
      }
    } catch (error) {
      console.error('Failed to save settings:', error)
    } finally {
      setSaving(false)
    }
  }

  async function handleUpload(file: File) {
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (data.url) {
        setSettings({ ...settings, journeyBgImage: data.url })
      }
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-medium text-admin-text">Settings</h1>
          <p className="text-admin-text-muted text-sm mt-1">Manage site-wide settings</p>
        </div>
        <Button variant="admin-primary" onClick={handleSave} loading={saving}>
          <Save className="w-4 h-4" /> Save Settings
        </Button>
      </div>

      <div className="space-y-6">
        <div className="admin-card">
          <h2 className="text-lg font-medium text-admin-text mb-4">Contact Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Contact Email"
              type="email"
              placeholder="info@hainanhardware.com"
              value={settings.contactEmail}
              onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              admin
            />
            <Input
              label="Contact Phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={settings.contactPhone}
              onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
              admin
            />
          </div>
          <div className="mt-4">
            <Textarea
              label="Address"
              placeholder="Full business address"
              value={settings.contactAddress}
              onChange={(e) => setSettings({ ...settings, contactAddress: e.target.value })}
              admin
            />
          </div>
        </div>

        <div className="admin-card">
          <h2 className="text-lg font-medium text-admin-text mb-4">Social Media Links</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Facebook URL"
              placeholder="https://facebook.com/..."
              value={settings.facebookUrl}
              onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
              admin
            />
            <Input
              label="Instagram URL"
              placeholder="https://instagram.com/..."
              value={settings.instagramUrl}
              onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
              admin
            />
            <Input
              label="LinkedIn URL"
              placeholder="https://linkedin.com/..."
              value={settings.linkedinUrl}
              onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
              admin
            />
            <Input
              label="YouTube URL"
              placeholder="https://youtube.com/..."
              value={settings.youtubeUrl}
              onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })}
              admin
            />
          </div>
        </div>

        <div className="admin-card">
          <h2 className="text-lg font-medium text-admin-text mb-4">Catalogue</h2>
          <Input
            label="Catalogue PDF URL"
            placeholder="/catalogue/hainan-catalogue.pdf"
            value={settings.catalogueFileUrl}
            onChange={(e) => setSettings({ ...settings, catalogueFileUrl: e.target.value })}
            admin
          />
          <p className="text-xs text-admin-text-muted mt-2">
            Upload your PDF to /public/catalogue/ and enter the path here.
          </p>
        </div>

        <div className="admin-card">
          <h2 className="text-lg font-medium text-admin-text mb-4">Homepage — Our Journey Background</h2>

          <div className="border-2 border-dashed border-admin-border rounded-lg p-6 text-center mb-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleUpload(file)
              }}
            />
            <ImageIcon className="w-10 h-10 text-admin-text-muted mx-auto mb-2" />
            <p className="text-sm text-admin-text-muted mb-3">Upload a background image</p>
            <Button
              type="button"
              variant="admin-secondary"
              onClick={() => fileInputRef.current?.click()}
              loading={uploading}
            >
              <Upload className="w-4 h-4" /> Choose Image
            </Button>
          </div>

          <p className="text-xs text-admin-text-muted text-center mb-4">— OR —</p>

          <Input
            label="Background Image URL"
            placeholder="/uploads/journey-bg-..."
            value={settings.journeyBgImage}
            onChange={(e) => setSettings({ ...settings, journeyBgImage: e.target.value })}
            admin
          />
          <p className="text-xs text-admin-text-muted mt-2">
            Recommended: 1920x800px, dark/moody images work best.
          </p>
          {settings.journeyBgImage && (
            <div className="mt-4 relative h-40 bg-admin-bg border border-admin-border rounded-lg overflow-hidden group">
              <img
                src={settings.journeyBgImage}
                alt="Journey background preview"
                className="w-full h-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
              <button
                type="button"
                onClick={() => setSettings({ ...settings, journeyBgImage: '' })}
                className="absolute top-2 right-2 w-7 h-7 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="admin-card">
          <h2 className="text-lg font-medium text-admin-text mb-4">Typography</h2>
          <div>
            <label className="block text-sm font-medium text-admin-text mb-1.5">
              Website Font
            </label>
            <select
              value={settings.siteFont || defaultFont}
              onChange={(e) => setSettings({ ...settings, siteFont: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-admin-border text-admin-text focus:border-admin-gold focus:ring-1 focus:ring-admin-gold transition-all rounded-lg appearance-none cursor-pointer"
            >
              {fontOptions.map((font) => (
                <option key={font.name} value={font.name}>
                  {font.name}
                </option>
              ))}
            </select>
            <p className="text-xs text-admin-text-muted mt-2">
              Select a Google Font for the website. Changes apply site-wide. Default: {defaultFont}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}