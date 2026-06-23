'use client'

import { forwardRef, InputHTMLAttributes, LabelHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  admin?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, admin, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
    
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className={cn('block text-sm font-medium mb-1.5', admin ? 'text-admin-text' : 'text-gray')}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-4 py-3 bg-charcoal border text-white placeholder-gray focus:outline-none focus:ring-1 transition-all',
            admin
              ? 'bg-white border-admin-border text-admin-text placeholder-admin-text-muted focus:border-admin-gold focus:ring-admin-gold'
              : 'border-border focus:border-gold focus:ring-gold',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
            className
          )}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-sm text-red-500" role="alert">
            {error}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  admin?: boolean
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, admin, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
    
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className={cn('block text-sm font-medium mb-1.5', admin ? 'text-admin-text' : 'text-gray')}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-4 py-3 bg-charcoal border text-white placeholder-gray focus:outline-none focus:ring-1 transition-all resize-y min-h-[100px]',
            admin
              ? 'bg-white border-admin-border text-admin-text placeholder-admin-text-muted focus:border-admin-gold focus:ring-admin-gold'
              : 'border-border focus:border-gold focus:ring-gold',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
            className
          )}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-sm text-red-500" role="alert">
            {error}
          </p>
        )}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  admin?: boolean
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, admin, children, ...props }, ref) => (
    <label
      ref={ref}
      className={cn('block text-sm font-medium mb-1.5', admin ? 'text-admin-text' : 'text-gray', className)}
      {...props}
    >
      {children}
    </label>
  )
)

Label.displayName = 'Label'