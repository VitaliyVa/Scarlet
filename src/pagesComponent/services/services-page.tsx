import { Main } from "@/shared/ui/base";
import { type Locale } from "@/shared/config/i18n";
import { useServerTranslation } from "@/shared/lib/i18n";
import { HeroServicesSection } from "./HeroServicesSection";
import { ServicesListSection } from "./ServicesListSection";
import { GallerySection } from "../home/GallerySection";
import { ReviewsSection } from "../home/ReviewsSection";
import { ConsultationSection } from "../home/ConsultationSection";
import { ContactSection } from "../home/ContactSection";
import { VerticalLines } from "../home/VerticalLines";

interface ServicesPageProps {
  locale: Locale;
}

export async function ServicesPage({ locale }: ServicesPageProps) {
  const { t } = await useServerTranslation(locale, "services");

  return (
    <Main className="min-h-screen">
      <VerticalLines />
      {/* Hero Section */}
      <HeroServicesSection
        title={t("hero.title")}
        description={t("hero.description")}
        ctaButton={t("hero.ctaButton")}
      />

      {/* Services List Section */}
      <ServicesListSection
        locale={locale}
        categories={{
          coloring: t("categories.coloring"),
          haircut: t("categories.haircut"),
          beauty: t("categories.beauty"),
          styling: t("categories.styling"),
        }}
        services={{
          solidColor: t("services.solidColor"),
          solidColorDesc: t("services.solidColorDesc"),
          highlights: t("services.highlights"),
          highlightsDesc: t("services.highlightsDesc"),
          airtouch: t("services.airtouch"),
          airtouchDesc: t("services.airtouchDesc"),
          balayage: t("services.balayage"),
          balayageDesc: t("services.balayageDesc"),
          toner: t("services.toner"),
          tonerDesc: t("services.tonerDesc"),
          learnMore: t("services.learnMore"),
        }}
      />
      {/* Reviews Section */}
      <ReviewsSection locale={locale} />
      {/* Gallery Section */}
      <GallerySection locale={locale} />
      {/* Contact Section */}
      <ContactSection locale={locale} />
      {/* Consultation Section */}
      <ConsultationSection locale={locale} />
    </Main>
  );
}
