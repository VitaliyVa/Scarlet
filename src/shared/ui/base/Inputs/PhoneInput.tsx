'use client'

import { IMaskInput } from 'react-imask'
import { cn } from '@/shared/lib/utils'

interface PhoneInputProps {
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
  className?: string
}

export function PhoneInput({
  label,
  value,
  onChange,
  error,
  className,
}: PhoneInputProps) {
  const hasValue = value.length > 0

  return (
    <div className={cn('relative w-full', className)}>
      <IMaskInput
        mask="+1 (000) 000-0000"
        value={value}
        unmask={false} // Зберігаємо формат з маскою
        onAccept={(value) => {
          // Створюємо synthetic event для сумісності
          const event = {
            target: { value },
            currentTarget: { value },
          } as React.ChangeEvent<HTMLInputElement>
          onChange(event)
        }}
        placeholder=""
        className={cn(
          'peer w-full border-b bg-transparent h-[39px] pb-2 pt-2.5 px-2.5 font-inter text-[14px] font-normal leading-normal text-white outline-none transition-colors',
          error
            ? 'border-red-500 focus:border-red-500'
            : 'border-white/40 focus:border-white',
        )}
      />
      <label
        className={cn(
          'pointer-events-none absolute left-2.5 top-2 font-inter text-[14px] font-normal leading-normal text-white/50 transition-all duration-200',
          hasValue && '-top-1 text-[12px] text-white/70',
          'peer-focus:-top-1 peer-focus:text-[12px] peer-focus:text-white/70',
        )}
      >
        {label}
      </label>
      {error && (
        <p className="mt-1 font-inter text-[12px] font-normal text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

