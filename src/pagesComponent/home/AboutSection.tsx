import { Section } from "@/shared/ui/base";
import Image from "next/image";
import aboutImage1 from "@/shared/assets/images/home/about-image-1.png";
import aboutImage2 from "@/shared/assets/images/home/about-image-2.png";
import aboutImage3 from "@/shared/assets/images/home/about-image-3.png";

interface AboutSectionProps {
  title: string;
  intro: string;
  mission: string;
  founder: string;
}

export function AboutSection({
  title,
  intro,
  mission,
  founder,
}: AboutSectionProps) {
  return (
    <Section className="bg-white py-14 lg:py-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Desktop Layout */}
        <div className="hidden lg:flex md:gap-8 lg:gap-3 xl:gap-16 max-w-7xl mx-auto">
          {/* Left Column */}
          <div className="flex-1 max-w-[420px]">
            {/* Image 1 */}
            <div className="relative aspect-[420/240] w-full overflow-hidden rounded-lg mb-10 xl:mb-12">
              <Image
                src={aboutImage1}
                alt="Scarlett O'Hair Salon exterior"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 420px, 420px"
              />
            </div>

            {/* Mission Text */}
            <p className="font-inter text-[16px] font-normal leading-normal text-dark">
              {mission}
            </p>
          </div>

          {/* Right Column */}
          <div className="flex-1 relative">
            {/* Title */}
            <h2 className="font-radio-canada text-[32px] lg:text-[36px] xl:text-[42px] font-medium leading-normal text-dark mb-6">
              {title}
            </h2>

            {/* Intro Text */}
            <p className="font-inter text-[16px] font-normal leading-normal text-dark mb-[60px] xl:mb-[120px] pr-[190px]">
              {intro}
            </p>

            {/* Bottom Section with Image 2 and Founder Text */}
            <div className="flex gap-6 items-end">
              {/* Image 2 */}
              <div className="relative aspect-[325/217] w-[200px] lg:w-[250px] xl:w-[325px] overflow-hidden rounded-lg shrink-0">
                <Image
                  src={aboutImage3}
                  alt="Stylist at Scarlett O'Hair Salon"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 200px, (max-width: 1280px) 250px, 325px"
                />
              </div>

              {/* Founder Text */}
              <p className="font-inter text-[16px] font-normal leading-normal text-dark flex-1">
                {founder}
              </p>
            </div>
            <div className="absolute top-0 right-0 w-[160px]">
              <Image
                src={aboutImage2}
                alt="Hair treatment at Scarlett O'Hair Salon"
                fill
                className="object-cover !w-[160px] !h-auto"
                sizes="190px"
              />
            </div>
          </div>

          {/* Image 3 - Third Column
          <div className="hidden lg:block relative w-[190px] h-[285px] overflow-hidden rounded-lg self-end">
            
          </div> */}
        </div>

        {/* Mobile Layout */}
        <div className="flex flex-col gap-8 lg:hidden mx-auto">
          {/* Title */}
          <h2 className="font-radio-canada text-[36px] font-medium leading-none text-dark">
            {title}
          </h2>

          {/* Intro Text */}
          <p className="font-inter text-[16px] font-normal leading-normal text-dark">
            {intro}
          </p>

          {/* Image 1 */}
          <div className="relative aspect-[372/213] w-full overflow-hidden rounded-lg">
            <Image
              src={aboutImage1}
              alt="Scarlett O'Hair Salon exterior"
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>

          {/* Mission Text and Image 2 Row */}
          <div className="flex items-start justify-between gap-4">
            <p className="font-inter text-[16px] font-normal leading-normal text-dark">
              {mission}
            </p>
            <div className="relative aspect-[156/206] w-[156px] overflow-hidden rounded-lg shrink-0">
              <Image
                src={aboutImage3}
                alt="Hair treatment at Scarlett O'Hair Salon"
                fill
                className="object-cover"
                sizes="156px"
              />
            </div>
          </div>

          {/* Founder Text and Image 3 Row */}
          <div className="flex items-start gap-6">
            <div className="relative w-[176px] h-[200px] rounded-lg shrink-0">
              <Image
                src={aboutImage2}
                alt="Stylist at Scarlett O'Hair Salon"
                fill
                className="object-cover"
                sizes="176px"
              />
            </div>

            <p className="font-inter text-[16px] font-normal leading-normal text-dark">
              {founder}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
