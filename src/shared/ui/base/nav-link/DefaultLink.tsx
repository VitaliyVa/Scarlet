import { cn } from '@/shared/lib/utils'
import Link from 'next/link'

interface DefaultLinkProps {
  url: string
  className?: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void
  children: React.ReactNode
}

export function DefaultLink({ url, className, onClick, children }: DefaultLinkProps) {
  return (
    <Link href={url} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
