'use client'
import { cn } from '@/shared/lib/utils'
import { AnimatedLink } from './AnimatedLink'
import { DefaultLink } from './DefaultLink'

interface NavLinkProps {
  href: string
  className?: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void
  children: React.ReactNode
}

export function NavLink({ href, className, onClick, children }: NavLinkProps) {
  const mergedClassName = cn('', className)
  // CSR: перевірка підтримки View Transitions
  if (typeof document !== 'undefined' && typeof document.startViewTransition === 'function') {
    return (
      <AnimatedLink url={href} className={mergedClassName} onClick={onClick}>
        {children}
      </AnimatedLink>
    )
  } else {
    return (
      <DefaultLink url={href} className={mergedClassName} onClick={onClick}>
        {children}
      </DefaultLink>
    )
  }
}
