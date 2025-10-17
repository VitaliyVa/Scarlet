import { Section } from '@/shared/ui/base'
import Image from 'next/image'
import whyUs1 from '@/shared/assets/images/home/why-us-1.png'
import whyUs2 from '@/shared/assets/images/home/why-us-2.png'
import whyUs3 from '@/shared/assets/images/home/why-us-3.png'

interface Advantage {
  title: string
  description: string
}

interface WhyUsSectionProps {
  title: string
  advantages: {
    professionals: Advantage
    consultations: Advantage
    products: Advantage
    atmosphere: Advantage
  }
}

export function WhyUsSection({ title, advantages }: WhyUsSectionProps) {
  const advantagesList = [
    advantages.professionals,
    advantages.consultations,
    advantages.products,
    advantages.atmosphere,
  ]

  return (
    <Section className="bg-white py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-8 md:gap-12">
          {/* Title */}
          <h2 className="text-center font-radio-canada text-[36px] font-normal leading-normal text-dark md:text-[42px]">
            {title}
          </h2>

          {/* Mobile Layout - Text in 2 columns, Images in row */}
          <div className="flex flex-col gap-8 md:hidden">
            {/* Advantages in 2 columns */}
            <div className="flex flex-col gap-8">
              {/* First row - 2 advantages */}
              <div className="flex gap-2.5">
                <div className="flex flex-1 flex-col gap-3.5 text-center">
                  <h3 className="font-radio-canada text-[20px] max-900:min-h-[60px] font-normal leading-normal text-dark">
                    {advantagesList[0].title}
                  </h3>
                  <p className="font-inter text-[14px] font-normal leading-normal text-dark">
                    {advantagesList[0].description}
                  </p>
                </div>
                <div className="flex flex-1 flex-col gap-3.5 text-center">
                  <h3 className="font-radio-canada text-[20px] max-900:min-h-[60px] font-normal leading-normal text-dark">
                    {advantagesList[1].title}
                  </h3>
                  <p className="font-inter text-[14px] font-normal leading-normal text-dark">
                    {advantagesList[1].description}
                  </p>
                </div>
              </div>
              
              {/* Second row - 2 advantages */}
              <div className="flex gap-2.5">
                <div className="flex flex-1 flex-col gap-3.5 text-center">
                  <h3 className="font-radio-canada text-[20px] max-900:min-h-[60px] font-normal leading-normal text-dark">
                    {advantagesList[2].title}
                  </h3>
                  <p className="font-inter text-[14px] font-normal leading-normal text-dark">
                    {advantagesList[2].description}
                  </p>
                </div>
                <div className="flex flex-1 flex-col gap-3.5 text-center">
                  <h3 className="font-radio-canada text-[20px] max-900:min-h-[60px] font-normal leading-normal text-dark">
                    {advantagesList[3].title}
                  </h3>
                  <p className="font-inter text-[14px] font-normal leading-normal text-dark">
                    {advantagesList[3].description}
                  </p>
                </div>
              </div>
            </div>

            {/* Images in horizontal row */}
            <div className="relative h-[152px] w-full">
              {/* Image 1 - Left (rotated) */}
              <div className="absolute left-0 top-0 h-[76px] w-[136px] overflow-hidden rounded-lg">
                <div className="relative h-full w-full rotate-180 scale-y-[-1]">
                  <Image
                    src={whyUs1}
                    alt="Hair styling"
                    fill
                    className="object-cover"
                    sizes="136px"
                  />
                </div>
              </div>

              {/* Image 2 - Center (largest) */}
              <div className="absolute left-1/2 top-0 h-[152px] w-[123px] -translate-x-1/2 overflow-hidden rounded-lg">
                <Image
                  src={whyUs2}
                  alt="Hair care"
                  fill
                  className="object-cover"
                  sizes="123px"
                />
              </div>

              {/* Image 3 - Right */}
              <div className="absolute right-0 top-[22px] h-[79px] w-[98px] overflow-hidden rounded-lg">
                <Image
                  src={whyUs3}
                  alt="Hair treatment"
                  fill
                  className="object-cover"
                  sizes="98px"
                />
              </div>
            </div>
          </div>

          {/* Desktop Layout - Original */}
          <div className="hidden md:block">
            {/* Advantages Grid */}
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-6 mb-10">
              {advantagesList.map((advantage, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-3.5 text-center"
                >
                  <h3 className="font-radio-canada text-[20px] font-normal leading-normal text-dark lg:text-[24px]">
                    {advantage.title}
                  </h3>
                  <p className="font-inter text-[14px] font-normal leading-normal text-dark">
                    {advantage.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Images Composition */}
            <div className="relative mx-auto h-[320px] w-full max-w-[734px]">
              {/* Image 1 - Left (rotated) */}
              <div className="absolute left-0 top-[36px] h-[154px] w-[275px] overflow-hidden rounded-lg">
                <div className="relative h-full w-full rotate-180 scale-y-[-1]">
                  <Image
                    src={whyUs1}
                    alt="Hair styling"
                    fill
                    className="object-cover"
                    sizes="275px"
                  />
                </div>
              </div>

              {/* Image 2 - Center (largest) */}
              <div className="absolute left-[281px] top-[10px] h-[300px] w-[250px] overflow-hidden rounded-lg">
                <Image
                  src={whyUs2}
                  alt="Hair care"
                  fill
                  className="object-cover"
                  sizes="250px"
                />
              </div>

              {/* Image 3 - Right (top) */}
              <div className="absolute right-0 top-0 h-[160px] w-[197px] overflow-hidden rounded-lg">
                <Image
                  src={whyUs3}
                  alt="Hair treatment"
                  fill
                  className="object-cover"
                  sizes="197px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

