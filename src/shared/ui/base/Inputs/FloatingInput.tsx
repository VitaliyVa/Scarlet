'use client'

import { cn } from '@/shared/lib/utils'
import { useState, type InputHTMLAttributes } from 'react'

interface FloatingInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'placeholder'> {
  label: string
  error?: string
  isTextArea?: boolean
  rows?: number
}

export function FloatingInput({
  label,
  error,
  isTextArea = false,
  rows = 3,
  className,
  value,
  onChange,
  onFocus,
  onBlur,
  ...props
}: FloatingInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const hasValue = value !== undefined && value !== ''

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setIsFocused(true)
    onFocus?.(e as any)
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setIsFocused(false)
    onBlur?.(e as any)
  }

  const isLabelFloating = isFocused || hasValue

  const inputClasses = cn(
    'w-full bg-transparent font-inter text-[14px] font-normal text-white outline-none transition-all duration-200',
    'pb-2 pt-2.5 px-2.5',
    isTextArea && 'resize-none',
    className
  )

  const containerClasses = cn(
    'relative w-full border-b border-white/30 transition-colors duration-200',
    isFocused && 'border-white/50',
    error && 'border-accent'
  )

  const labelClasses = cn(
    'pointer-events-none absolute left-2.5 font-inter text-[14px] text-white/50 transition-all duration-200',
    isLabelFloating
      ? '-top-1 text-[12px] text-white/70'
      : isTextArea
        ? 'top-3'
        : 'top-1/2 -translate-y-1/2'
  )

  return (
    <div className="flex w-full flex-col gap-1">
      <div className={containerClasses}>
        <label className={labelClasses}>{label}</label>
        {isTextArea ? (
          <textarea
            className={inputClasses}
            value={value}
            onChange={onChange as any}
            onFocus={handleFocus}
            onBlur={handleBlur}
            rows={rows}
            {...(props as any)}
          />
        ) : (
          <input
            className={inputClasses}
            value={value}
            onChange={onChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />
        )}
      </div>
      {error && (
        <span className="px-2.5 font-inter text-[12px] text-accent">{error}</span>
      )}
    </div>
  )
}

