import { cn } from '@/shared/lib/utils'
import * as React from 'react'

interface PopoverProps {
  trigger: React.ReactElement
  children: React.ReactNode
  className?: string
  autoFocusPanel?: boolean
  isHover?: boolean
}

export const Popover: React.FC<PopoverProps> = ({
  trigger,
  children,
  className,
  autoFocusPanel = true,
  isHover = false,
}) => {
  const [open, setOpen] = React.useState(false)
  const panelRef = React.useRef<HTMLDivElement | null>(null)
  const triggerRef = React.useRef<HTMLDivElement | null>(null)
  const closeTimeout = React.useRef<NodeJS.Timeout | null>(null)

  // Hover logic with delay
  React.useEffect(() => {
    if (!isHover) return
    const node = triggerRef.current
    if (!node) return
    const handleEnter = () => {
      if (closeTimeout.current) clearTimeout(closeTimeout.current)
      setOpen(true)
    }
    const handleLeave = () => {
      closeTimeout.current = setTimeout(() => setOpen(false), 10)
    }
    node.addEventListener('mouseenter', handleEnter)
    node.addEventListener('mouseleave', handleLeave)
    return () => {
      node.removeEventListener('mouseenter', handleEnter)
      node.removeEventListener('mouseleave', handleLeave)
      if (closeTimeout.current) clearTimeout(closeTimeout.current)
    }
  }, [isHover])

  // Hover logic for panel
  React.useEffect(() => {
    if (!isHover) return
    const panel = panelRef.current
    if (!panel) return
    const handleEnter = () => {
      if (closeTimeout.current) clearTimeout(closeTimeout.current)
    }
    const handleLeave = () => {
      closeTimeout.current = setTimeout(() => setOpen(false), 10)
    }
    panel.addEventListener('mouseenter', handleEnter)
    panel.addEventListener('mouseleave', handleLeave)
    return () => {
      panel.removeEventListener('mouseenter', handleEnter)
      panel.removeEventListener('mouseleave', handleLeave)
    }
  }, [isHover, open])

  // Закриття по кліку поза
  React.useEffect(() => {
    if (!open) return
    const handleClick = (e: MouseEvent) => {
      if (
        triggerRef.current &&
        (triggerRef.current === e.target || triggerRef.current.contains(e.target as Node))
      ) {
        return
      }
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open])

  // Закриття по Escape
  React.useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open])

  // Фокус на панелі при відкритті
  React.useEffect(() => {
    if (open && panelRef.current && autoFocusPanel) {
      panelRef.current.focus()
    }
  }, [open, autoFocusPanel])

  // Клонування trigger з onClick
  const triggerWithProps = React.isValidElement(trigger)
    ? React.cloneElement(trigger as React.ReactElement<any>, {
        ref: triggerRef,
        onClick: (e: React.MouseEvent) => {
          if (!isHover) setOpen((v) => !v)
          const t = trigger as React.ReactElement<any>
          if (t.props && typeof t.props.onClick === 'function') t.props.onClick(e)
        },
        'aria-haspopup': 'dialog',
        'aria-expanded': open,
        tabIndex: 0,
        onKeyDown: (e: React.KeyboardEvent) => {
          if ((e.key === 'Enter' || e.key === ' ') && !open) setOpen(true)
          const t = trigger as React.ReactElement<any>
          if (t.props && typeof t.props.onKeyDown === 'function') t.props.onKeyDown(e)
        },
        style: { ...(trigger as React.ReactElement<any>).props.style },
      })
    : trigger

  return (
    <div className="relative w-full">
      {triggerWithProps}
      {open && (
        <div
          ref={panelRef}
          tabIndex={-1}
          className={cn(
            'absolute z-50 mt-0 left-0 right-0 w-full rounded-xl bg-background border border-glassOutline outline-none shadow-xl p-4 transition-all duration-200',
            className
          )}
          role="dialog"
          aria-modal="true"
        >
          {children}
        </div>
      )}
    </div>
  )
}
