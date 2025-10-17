'use client'
import { useTransitionRouter } from 'next-view-transitions'
import Link from 'next/link'

interface AnimatedLinkProps {
  url: string
  className?: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void
  children: React.ReactNode
}

export function AnimatedLink({ url, className, onClick, children }: AnimatedLinkProps) {
  const router = useTransitionRouter()

  function pageAnimation() {
    document.documentElement.animate(
      [
        { opacity: 1, transform: 'translateY(0)' },
        { opacity: 0.2, transform: 'translateY(-35%)' },
      ],
      {
        duration: 1500,
        easing: 'cubic-bezier(0.87, 0, 0.13, 1)',
        fill: 'forwards',
        pseudoElement: '::view-transition-old(root)',
      }
    )
    document.documentElement.animate(
      [
        { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
        { clipPath: 'polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)' },
      ],
      {
        duration: 1500,
        easing: 'cubic-bezier(0.87, 0, 0.13, 1)',
        fill: 'forwards',
        pseudoElement: '::view-transition-new(root)',
      }
    )
  }

  return (
    <Link
      href={url}
      onClick={(e) => {
        // Додаємо кастомний лоадер
        const indicator = document.createElement('div')
        indicator.className = 'page-loading-indicator'
        document.body.appendChild(indicator)
        e.preventDefault()

        // Видаляємо лоадер після анімації
        setTimeout(() => {
          router.push(url, {
            onTransitionReady: () => {
              indicator.remove()
              pageAnimation()
            },
          })
        }, 250)

        if (onClick) onClick(e)
      }}
      className={className}
    >
      {children}
    </Link>
  )
}
