'use client'

import { ArrowLeft } from '@/shared/assets/icons/ArrowLeft'
import { ArrowRight } from '@/shared/assets/icons/ArrowRight'
import { useRouter, usePathname } from 'next/navigation'
import { cn } from '@/shared/lib/utils'
import { type Locale } from '@/shared/config/i18n'

interface BlogPaginationProps {
  currentPage: number
  totalPages: number
  locale: Locale
}

export function BlogPagination({ currentPage, totalPages, locale }: BlogPaginationProps) {
  const router = useRouter()
  const pathname = usePathname()

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      const url = page === 1 ? pathname : `${pathname}?page=${page}`
      router.push(url)
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="flex items-center justify-center gap-[60px]">
      {/* Previous Button */}
      <button
        type="button"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex h-[42px] w-[42px] rotate-180 scale-y-[-100%] items-center justify-center text-dark transition-opacity hover:opacity-70 disabled:opacity-30"
        aria-label="Previous page"
      >
        <ArrowRight className="h-full w-full" />
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-10">
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => handlePageChange(page)}
            className={cn(
              'font-radio-canada text-[24px] uppercase leading-normal transition-colors duration-300',
              currentPage === page
                ? 'bg-clip-text font-semibold'
                : 'font-light text-dark hover:text-goldBase',
            )}
            style={
              currentPage === page
                ? {
                    background: 'var(--gold)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }
                : undefined
            }
          >
            {page}
          </button>
        ))}
      </div>

      {/* Next Button */}
      <button
        type="button"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex h-[42px] w-[42px] items-center justify-center text-dark transition-opacity hover:opacity-70 disabled:opacity-30"
        aria-label="Next page"
      >
        <ArrowRight className="h-full w-full" />
      </button>
    </div>
  )
}

