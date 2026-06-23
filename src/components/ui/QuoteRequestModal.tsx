'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'

interface QuoteRequestModalProps {
  isOpen: boolean
  onClose: () => void
  productName?: string
  productId?: string
}

export function QuoteRequestModal({ isOpen, onClose, productName, productId }: QuoteRequestModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, productId }),
      })
      if (res.ok) {
        setIsSuccess(true)
        setForm({ name: '', email: '', phone: '', message: '' })
        setTimeout(() => { setIsSuccess(false); onClose() }, 3000)
      }
    } catch (error) {
      console.error('Quote request failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-md bg-charcoal border border-gold/20 shadow-[0_0_60px_rgba(0,0,0,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gold/10 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-xl text-gold tracking-wide">Request a Quote</h3>
                {productName && <p className="text-gray text-sm mt-1">for {productName}</p>}
              </div>
              <button onClick={onClose} className="text-gray hover:text-gold transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {isSuccess ? (
              <div className="p-8 text-center">
                <CheckCircle className="w-16 h-16 text-gold mx-auto mb-4" />
                <h4 className="font-serif text-xl text-white mb-2">Thank You!</h4>
                <p className="text-gray text-sm">Your quote request has been submitted. We will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <Input
                  label="Full Name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <Input
                  label="Phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
                <Textarea
                  label="Message"
                  placeholder="Tell us about your requirements..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                />
                <Button type="submit" variant="primary" className="w-full" loading={isSubmitting}>
                  <Send className="w-4 h-4" /> Submit Request
                </Button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}