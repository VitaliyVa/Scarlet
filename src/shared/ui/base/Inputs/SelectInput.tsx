import { Arrow } from '@/shared/assets/icons/Arrow'
import { cn } from '@/shared/lib/utils'
import * as React from 'react'

export type OptionType = {
  value: string
  label: string
  icon?: React.ReactNode
}

export interface SelectInputProps {
  options: OptionType[]
  value?: OptionType | null
  onChange?: (option: OptionType | null) => void
  isRequired?: boolean
  isDisabled?: boolean
  error?: boolean
  className?: string
  placeholder?: string
  name?: string
  id?: string
  'aria-label'?: string
}

export const SelectInput: React.FC<SelectInputProps> = ({
  options,
  value,
  onChange,
  isRequired = false,
  isDisabled = false,
  error = false,
  placeholder = 'Оберіть...',
  className,
  name,
  id,
  'aria-label': ariaLabel,
}) => {
  const [open, setOpen] = React.useState(false)
  const [focusedIndex, setFocusedIndex] = React.useState<number | null>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const listRef = React.useRef<HTMLUListElement>(null)

  React.useEffect(() => {
    if (open && listRef.current && focusedIndex !== null) {
      const el = listRef.current.children[focusedIndex] as HTMLElement
      if (el) el.scrollIntoView({ block: 'nearest' })
    }
  }, [open, focusedIndex])

  React.useEffect(() => {
    if (!open) setFocusedIndex(null)
  }, [open])

  const handleSelect = (opt: OptionType) => {
    onChange?.(opt)
    setOpen(false)
    triggerRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        setOpen(true)
        setFocusedIndex(value ? options.findIndex((o) => o.value === value.value) : 0)
        e.preventDefault()
      }
      return
    }
    if (e.key === 'ArrowDown') {
      setFocusedIndex((i) => (i === null ? 0 : Math.min(i + 1, options.length - 1)))
      e.preventDefault()
    } else if (e.key === 'ArrowUp') {
      setFocusedIndex((i) => (i === null ? options.length - 1 : Math.max(i - 1, 0)))
      e.preventDefault()
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (focusedIndex !== null) handleSelect(options[focusedIndex])
      e.preventDefault()
    } else if (e.key === 'Escape') {
      setOpen(false)
      triggerRef.current?.focus()
      e.preventDefault()
    }
  }

  React.useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node) &&
        listRef.current &&
        !listRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  return (
    <div className={cn('w-full relative', className)}>
      <button
        ref={triggerRef}
        id={id}
        name={name}
        aria-label={ariaLabel}
        type="button"
        className={cn(
          'flex items-center border-solidOutlines justify-between bg-hoverBg rounded-[12px] border transition-colors outline-none min-h-[48px] px-5 py-0 w-full font-radio-canada text-[18px] max-1440:!min-h-[41px] max-1440:py-1',
          error
            ? 'border-accent'
            : isDisabled
              ? 'border-solidOutlines opacity-50 cursor-not-allowed'
              : 'border-solidOutlines',
          'focus:border-textColor',
          !!value?.value ? 'border-textColor' : 'text-inputPlaceholder'
        )}
        disabled={isDisabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={error}
        aria-required={isRequired}
        tabIndex={0}
        onClick={() => !isDisabled && setOpen((o) => !o)}
        onKeyDown={handleKeyDown}
      >
        <span className={cn('flex-1 text-left truncate', !value && 'text-textColor/60')}>
          {value ? value.label : placeholder}
        </span>
        {!error && (
          <span
            className={cn(
              'w-5 h-5 text-solidOutlines transition-transform duration-200',
              open && 'rotate-180'
            )}
          >
            <Arrow />
          </span>
        )}
      </button>
      {open && (
        <ul
          ref={listRef}
          tabIndex={-1}
          role="listbox"
          aria-activedescendant={
            focusedIndex !== null ? `select-opt-${options[focusedIndex].value}` : undefined
          }
          className={cn(
            'absolute left-0 mt-1 z-20 bg-hoverBg border border-solidOutlines rounded-[12px] shadow-lg overflow-auto animate-fadeInMenu w-full max-h-60'
          )}
        >
          {options.map((opt, i) => {
            const isActive = value?.value === opt.value || focusedIndex === i
            return (
              <li
                id={`select-opt-${opt.value}`}
                key={opt.value}
                role="option"
                aria-selected={value?.value === opt.value}
                className={cn(
                  'flex items-center gap-2 px-5 py-3 text-base font-normal font-radio-canada leading-normal tracking-[0.34px] max-720:text-sm min-h-[48px] cursor-pointer transition-colors border-b border-solidOutlines last:border-b-0 last:border-b-transparent max-1440:!min-h-[41px] max-1440:py-3',
                  isActive ? 'bg-solidOutlines' : 'text-textColor',
                  'hover:bg-solidOutlines'
                )}
                onClick={() => handleSelect(opt)}
                onMouseEnter={() => setFocusedIndex(i)}
              >
                <span className="flex-1 text-left">{opt.label}</span>
                {opt.icon && <span className="ml-auto flex items-center">{opt.icon}</span>}
              </li>
            )
          })}
        </ul>
      )}
      <div className="absolute min-h-[22px] mt-1 flex items-center right-3 top-2">
        {error ? (
          <span className="text-accent text-base font-normal font-radio-canada leading-normal tracking-[0.34px] max-720:text-sm">
            Required
          </span>
        ) : null}
      </div>
      <style>{`
        @keyframes fadeInMenu {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
