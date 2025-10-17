import { Section } from '@/shared/ui/base'
import { Button } from '@/shared/ui/base'
import Image from 'next/image'
import newLookImage from '@/shared/assets/images/home/new-look-blonde.png'

interface NewLookSectionProps {
  title: string
  titleHighlight: string
  description: string
  ctaButton: string
}

export function NewLookSection({
  title,
  titleHighlight,
  description,
  ctaButton,
}: NewLookSectionProps) {
  return (
    <Section className="relative bg-dark py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center gap-12 md:flex-row md:gap-20">
          {/* Text Content */}
          <div className="flex max-w-[520px] flex-col gap-6 md:gap-10 md:order-1 text-center md:text-left">
            {/* Title and Description */}
            <div className="flex flex-col gap-5">
              <h2 className="font-radio-canada text-[32px] font-medium leading-normal text-white md:text-[42px]">
                {title}
                <span
                  className="bg-clip-text"
                  style={{
                    background: 'var(--gold)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {titleHighlight}
                </span>
              </h2>
              <p className="max-w-[488px] font-inter text-[16px] font-normal leading-normal text-white">
                {description}
              </p>
            </div>

            {/* CTA Button */}
            <Button variant="default" className="w-fit text-[16px] font-normal mx-auto md:mx-0">
              {ctaButton}
            </Button>
          </div>

          {/* Image */}
          <div className="relative h-[300px] w-[280px] shrink-0 overflow-hidden rounded-lg md:order-2">
            <Image
              src={newLookImage}
              alt="Fresh new look"
              fill
              className="object-cover"
              sizes="280px"
            />
          </div>
        </div>
      </div>
    </Section>
  )
}