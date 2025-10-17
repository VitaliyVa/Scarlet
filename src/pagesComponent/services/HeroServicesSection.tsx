import { Section } from '@/shared/ui/base'
import { Button } from '@/shared/ui/base'
import Image from 'next/image'
import heroBlondeBack from '@/shared/assets/images/services/hero-blonde-back.png'
import heroHairWash from '@/shared/assets/images/services/hero-hair-wash.png'
import heroBlondeSide from '@/shared/assets/images/services/hero-blonde-side.png'

interface HeroServicesSectionProps {
  title: string
  description: string
  ctaButton: string
}

export function HeroServicesSection({ title, description, ctaButton }: HeroServicesSectionProps) {
  return (
    <Section className="bg-white py-[30px] md:py-20">
      <div className="relative container mx-auto">
        {/* Desktop Layout */}
        <div className="relative hidden lg:block">
          {/* Main flex layout */}
          <div className="flex gap-8 items-start">
            {/* Left image */}
            <div className="flex-shrink-0">
              <div className="relative h-[331px] w-[248px] overflow-hidden rounded-lg">
                <Image
                  src={heroBlondeBack}
                  alt="Blonde hair back view"
                  fill
                  className="object-cover"
                  sizes="248px"
                />
              </div>
            </div>

            {/* Content with right padding */}
            <div className="flex-1 pr-[224px] flex flex-col gap-6">
              <h1 className="font-radio-canada text-[60px] font-normal capitalize leading-normal text-dark">
                {title}
              </h1>
              <p className="font-geologica text-[16px] font-light leading-normal text-dark">
                {description}
              </p>
              <Button
                variant="secondary"
                className="w-fit border border-dark bg-white px-6 py-4 text-[16px] font-normal text-dark"
              >
                {ctaButton}
              </Button>
            </div>
          </div>

          {/* Decorative images - absolute positioned */}
          {/* Image 2 - Right Top - Hair wash */}
          <div className="absolute right-[215px] -bottom-[135px] h-[215px] w-[200px] overflow-hidden rounded-lg">
            <Image
              src={heroHairWash}
              alt="Hair washing process"
              fill
              className="object-cover"
              sizes="200px"
            />
          </div>

          {/* Image 3 - Right Bottom - Blonde hair side view */}
          <div className="absolute right-0 -bottom-[135px] h-[356px] w-[200px] overflow-hidden rounded-lg">
            <Image
              src={heroBlondeSide}
              alt="Blonde hair side view"
              fill
              className="object-cover"
              sizes="200px"
            />
          </div>
        </div>

        {/* Mobile & Tablet Layout */}
        <div className="flex flex-col gap-8 lg:hidden">
          {/* Content at top */}
          <div className="flex flex-col gap-[14px]">
            <h1 className="font-radio-canada text-[42px] font-normal capitalize leading-none text-dark">
              {title}
            </h1>
            <p className="font-geologica text-[14px] font-light leading-normal text-dark">
              {description}
            </p>
            <Button
              variant="secondary"
              className="w-[190px] border border-dark bg-white px-6 py-4 text-[16px] font-normal text-dark"
            >
              {ctaButton}
            </Button>
          </div>

          {/* Images at bottom - Grid layout */}
          <div className="grid grid-cols-2 gap-4">
            {/* Left image - spans 2 rows */}
            <div className="row-span-2">
              <div className="relative top-[50px] h-[313px] w-full overflow-hidden rounded-lg">
                <Image
                  src={heroBlondeSide}
                  alt="Blonde hair side view"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
            </div>
            
            {/* Right top image */}
            <div>
              <div className="relative h-[235px] w-full overflow-hidden rounded-lg">
                <Image
                  src={heroBlondeBack}
                  alt="Blonde hair back view"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
            </div>
            
            {/* Right bottom image */}
            <div>
              <div className="relative h-[191px] w-full overflow-hidden rounded-lg">
                <Image
                  src={heroHairWash}
                  alt="Hair washing process"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

