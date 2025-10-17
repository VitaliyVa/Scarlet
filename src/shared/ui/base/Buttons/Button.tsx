// Цей файл буде переміщено у base/Button.tsx

import { cn } from '@/shared/lib/utils'
import { Slot } from '@radix-ui/react-slot'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

const buttonVariants = cva(
  'rounded-[40px] w-full transition-all duration-500 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden',
  {
    variants: {
      variant: {
        default:
          'bg-transparent border border-white text-white text-lg font-semibold px-6 py-4 hover:[background-image:var(--gold)] hover:border-transparent hover:text-dark',
        secondary:
          'bg-white border border-white text-dark text-lg font-semibold px-6 py-4 hover:[background-image:var(--gold)] hover:border-transparent',
        text: 'text-base font-medium w-fit px-3 py-3 text-textColor bg-transparent hover:text-accent active:text-[#c41e0a]',
        icon: 'border border-accent bg-background text-textColor w-fit rounded-[16px] p-3 flex items-center justify-center hover:bg-hoverBg hover:border-accent active:bg-[#0a1020] active:border-[#c41e0a]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface ButtonProps extends VariantProps<typeof buttonVariants> {
  as?: 'button' | 'a'
  href?: string
  target?: string
  rel?: string
  asChild?: boolean
  type?: 'button' | 'submit' | 'reset'
  onClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement, MouseEvent>) => void
  isDisabled?: boolean
  className?: string
  children?: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      className,
      variant,
      as = 'button',
      asChild = false,
      type = 'button',
      onClick,
      isDisabled = false,
      href,
      target,
      rel,
      ...props
    },
    ref
  ) => {
    // Додаємо shimmer тільки для default і secondary варіантів, і тільки для button (не для посилань)
    const shouldHaveShimmer = as === 'button' && (variant === 'default' || variant === 'secondary')

    if (as === 'a') {
      return (
        <a
          className={cn(buttonVariants({ variant }), className)}
          href={href}
          target={target}
          rel={rel}
          ref={ref as React.Ref<HTMLAnchorElement>}
          aria-disabled={isDisabled}
          tabIndex={isDisabled ? -1 : 0}
          onClick={isDisabled ? (e) => e.preventDefault() : onClick}
          {...props}
        />
      )
    }
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(
          buttonVariants({ variant }),
          shouldHaveShimmer && 'button-shimmer',
          className
        )}
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        onClick={onClick}
        disabled={isDisabled}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
