'use client'

import { Section } from '@/shared/ui/base'
import { Button } from '@/shared/ui/base'
import heroProductsBackground from '@/shared/assets/images/products/hero-products-background.png'

interface HeroProductsSectionProps {
  title: string
  description: string
  ctaButton: string
}

export function HeroProductsSection({
  title,
  description,
  ctaButton,
}: HeroProductsSectionProps) {
  return (
    <Section
      id="hero-products"
      className="relative flex items-center justify-start bg-cover bg-center bg-no-repeat py-[120px] pt-[192px]"
      style={{
        backgroundImage: `url(${heroProductsBackground.src})`,
      }}
    >
      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'rgba(5, 5, 5, 0.70)',
        }}
      />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-7">
          {/* Text Content */}
          <div className="flex flex-col gap-2.5">
            <h1 className="font-radio-canada text-[32px] font-normal capitalize leading-normal text-white md:text-[60px]">
              {title}
            </h1>
            <p className="max-w-[643px] font-inter text-[16px] font-normal leading-normal text-white">
              {description}
            </p>
          </div>

          {/* CTA Button */}
          <Button
            variant="secondary"
            className="w-fit border border-white bg-transparent px-6 py-4 text-[16px] font-normal text-white hover:bg-white/10"
          >
            {ctaButton}
          </Button>
        </div>
      </div>
    </Section>
  )
}

