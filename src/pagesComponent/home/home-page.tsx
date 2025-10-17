import { Main, Section } from '@/shared/ui/base'
import { Button } from '@/shared/ui/base'
import { type Locale } from '@/shared/config/i18n'
import { useServerTranslation } from '@/shared/lib/i18n'
import heroBackground from '@/shared/assets/images/home/hero-salon-background.jpg'
import { AboutSection } from './AboutSection'
import { NewLookSection } from './NewLookSection'
import { ServicesSection } from './ServicesSection'
import { WhyUsSection } from './WhyUsSection'
import { InstagramSection } from './InstagramSection'
import { ReviewsSection } from './ReviewsSection'
import { GallerySection } from './GallerySection'
import { ContactSection } from './ContactSection'
import { ConsultationSection } from './ConsultationSection'
import { VerticalLines } from './VerticalLines'

interface HomePageProps {
  locale: Locale
}

export async function HomePage({ locale }: HomePageProps) {
  const { t } = await useServerTranslation(locale, 'home')
  
  return (
    <Main className="min-h-screen">
      {/* Vertical Background Lines */}
      <VerticalLines />
      
      {/* Hero Section */}
      <Section
        id="hero"
        className="relative px-4 flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat pt-[72px]"
        style={{
          backgroundImage: `url(${heroBackground.src})`,
        }}
      >
        {/* Dark gradient overlay for text readability */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(5, 5, 5, 0.80) 29.33%, rgba(25, 25, 25, 0.40) 100%)',
          }}
        />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-5 lg:gap-8 text-center text-white">
          <h1 className="max-w-4xl text-[42px] font-normal leading-none text-white lg:text-[60px] md:text-[50px] max-375:text-[32px]">
            {t('hero.title')}
          </h1>
          <p className="max-w-[580px] text-[18px] font-normal leading-normal text-white">
            {t('hero.description')}
          </p>
          
          {/* CTA Button */}
          <Button
            variant="default"
            className="px-6 py-4 text-[16px] font-normal max-w-[190px]"
          >
            {t('hero.ctaButton')}
          </Button>
        </div>
      </Section>

      {/* About Section */}
      <AboutSection
        title={t('about.title')}
        intro={t('about.intro')}
        mission={t('about.mission')}
        founder={t('about.founder')}
      />

      {/* New Look Section */}
      <NewLookSection
        title={t('newLook.title')}
        titleHighlight={t('newLook.titleHighlight')}
        description={t('newLook.description')}
        ctaButton={t('newLook.ctaButton')}
      />

      {/* Services Section */}
      <ServicesSection
        title={t('services.title')}
        viewAllButton={t('services.viewAllButton')}
        services={{
          airtouch: t('services.items.airtouch'),
          balayage: t('services.items.balayage'),
          colouring: t('services.items.colouring'),
          womenHaircut: t('services.items.womenHaircut'),
          menHaircut: t('services.items.menHaircut'),
          hairTreatments: t('services.items.hairTreatments'),
        }}
      />

      {/* Why Us Section */}
      <WhyUsSection
        title={t('whyUs.title')}
        advantages={{
          professionals: {
            title: t('whyUs.advantages.professionals.title'),
            description: t('whyUs.advantages.professionals.description'),
          },
          consultations: {
            title: t('whyUs.advantages.consultations.title'),
            description: t('whyUs.advantages.consultations.description'),
          },
          products: {
            title: t('whyUs.advantages.products.title'),
            description: t('whyUs.advantages.products.description'),
          },
          atmosphere: {
            title: t('whyUs.advantages.atmosphere.title'),
            description: t('whyUs.advantages.atmosphere.description'),
          },
        }}
      />
      {/* Instagram Section */}
      <InstagramSection title={t('instagram.title')} />

      {/* Reviews Section */}
      <ReviewsSection locale={locale} />

      {/* Gallery Section */}
      <GallerySection locale={locale} />

      {/* Contact Section */}
      <ContactSection locale={locale} />

      {/* Consultation Section */}
      <ConsultationSection locale={locale} />
    </Main>
  )
}
