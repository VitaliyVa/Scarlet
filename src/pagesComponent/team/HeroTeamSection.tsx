import { Section } from '@/shared/ui/base'
import Image from 'next/image'
import heroTeamBackground from '@/shared/assets/images/team/hero-team-background.png'

interface HeroTeamSectionProps {
  title: string
  subtitle: string
  description: string
  founder: {
    name: string
    title: string
  }
}

export function HeroTeamSection({
  title,
  subtitle,
  description,
  founder,
}: HeroTeamSectionProps) {
  return (
    <Section
      className="relative flex min-h-screen bg-cover bg-center bg-no-repeat pt-[72px]"
      style={{
        backgroundImage: `url(${heroTeamBackground.src})`,
      }}
    >
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'rgba(5, 5, 5, 0.60)',
        }}
      />

      {/* Content */}
      <div className="container mt-[64px] relative z-10 mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex max-w-[523px] flex-col gap-[100px]">
          {/* Main Text Block */}
          <div className="flex flex-col gap-3 text-white">
            <h1 className="font-radio-canada text-[32px] font-normal leading-tight text-white md:text-[60px]">
              {title}
            </h1>
            <p className="font-radio-canada text-[16px] font-normal leading-normal text-white md:text-[18px]">
              {subtitle}
            </p>
            <p className="font-inter text-[14px] font-light leading-normal text-white">
              {description}
            </p>
          </div>

          {/* Founder Info */}
          <div className="flex flex-col gap-1.5 text-white">
            <p className="font-radio-canada text-[18px] font-medium leading-normal text-white md:text-[20px]">
              {founder.name}
            </p>
            <p className="font-radio-canada text-[14px] font-light italic leading-normal text-white md:text-[16px]">
              {founder.title}
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

