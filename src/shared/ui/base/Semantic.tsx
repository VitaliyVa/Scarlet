// Цей файл буде переміщено у base/Semantic.tsx
import type { HTMLAttributes, ReactNode } from 'react'

export function Main({ children, ...props }: HTMLAttributes<HTMLElement>) {
  return <main {...props}>{children}</main>
}

export function Section({ children, ...props }: HTMLAttributes<HTMLElement>) {
  return <section {...props}>{children}</section>
}

export function Article({ children, ...props }: HTMLAttributes<HTMLElement>) {
  return <article {...props}>{children}</article>
}

export function Aside({ children, ...props }: HTMLAttributes<HTMLElement>) {
  return <aside {...props}>{children}</aside>
}

export function Nav({ children, ...props }: HTMLAttributes<HTMLElement>) {
  return <nav {...props}>{children}</nav>
}
