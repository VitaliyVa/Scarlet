import { Section } from '@/shared/ui/base'
import heroBlogBackground from '@/shared/assets/images/blog/hero-blog-background.png'

interface HeroBlogSectionProps {
  title: string
  description: string
}

export function HeroBlogSection({ title, description }: HeroBlogSectionProps) {
  return (
    <Section
      id="hero-blog"
      className="relative flex items-center justify-center bg-cover bg-center bg-no-repeat py-[120px] pt-[192px]"
      style={{
        backgroundImage: `url(${heroBlogBackground.src})`,
      }}
    >
      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'rgba(5, 5, 5, 0.60)',
        }}
      />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-2.5">
          <h1 className="font-radio-canada text-[32px] font-normal capitalize leading-normal text-white md:text-[60px]">
            {title}
          </h1>
          <p className="max-w-[643px] font-inter text-[16px] font-normal leading-normal text-white">
            {description}
          </p>
        </div>
      </div>
    </Section>
  )
}

