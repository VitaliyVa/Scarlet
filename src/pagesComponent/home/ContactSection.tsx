"use client";

import { Section } from "@/shared/ui/base";
import { PhoneNumber } from "@/shared/assets/icons/PhoneNumber";
import { MailIcon } from "@/shared/assets/icons/MailIcon";
import { LocationIcon } from "@/shared/assets/icons/LocationIcon";
import { InstaIcon } from "@/shared/assets/icons/InstaIcon";
import { FacebookIcon } from "@/shared/assets/icons/FacebookIcon";
import { HoursIcon } from "@/shared/assets/icons/HoursIcon";
import { useTranslation } from "@/shared/lib/i18n/client";
import { type Locale } from "@/shared/config/i18n";

interface ContactSectionProps {
  locale: Locale;
}

export function ContactSection({ locale }: ContactSectionProps) {
  const { t } = useTranslation(locale, "home");

  const workingHours = [
    { day: t("contact.hours.monday"), time: t("contact.hours.mondayTime") },
    { day: t("contact.hours.tuesday"), time: t("contact.hours.tuesdayTime") },
    {
      day: t("contact.hours.wednesday"),
      time: t("contact.hours.wednesdayTime"),
    },
    { day: t("contact.hours.thursday"), time: t("contact.hours.thursdayTime") },
    { day: t("contact.hours.friday"), time: t("contact.hours.fridayTime") },
    { day: t("contact.hours.saturday"), time: t("contact.hours.saturdayTime") },
    { day: t("contact.hours.sunday"), time: t("contact.hours.sundayTime") },
  ];

  return (
    <Section className="bg-white py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-8">
          {/* Title */}
          <h2 className="font-radio-canada text-[36px] font-normal leading-normal text-dark md:text-[42px]">
            {t("contact.title")}
          </h2>

          {/* Mobile/Tablet Layout - Contacts + Map in row, Hours below */}
          <div className="flex flex-col gap-8 lg:hidden">
            {/* First row: Contacts + Map */}
            <div className="flex gap-3">
              {/* Contacts Column */}
              <div className="flex w-[196px] flex-col gap-4.5">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <PhoneNumber className="h-6 w-6 shrink-0 text-dark" />
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-radio-canada text-[18px] font-medium leading-normal text-dark">
                      {t("contact.phone.label")}
                    </h3>
                    <a
                      href={`tel:${t("contact.phone.number")}`}
                      className="font-inter text-[16px] font-normal leading-normal text-dark transition-colors duration-300 hover:text-goldBase"
                    >
                      {t("contact.phone.display")}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <MailIcon className="h-6 w-6 shrink-0 text-dark" />
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-radio-canada text-[18px] font-medium leading-normal text-dark">
                      {t("contact.email.label")}
                    </h3>
                    <a
                      href={`mailto:${t("contact.email.address")}`}
                      className="font-inter text-[16px] font-normal leading-normal text-dark transition-colors duration-300 hover:text-goldBase"
                    >
                      {t("contact.email.address")}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3">
                  <LocationIcon className="h-6 w-6 shrink-0 text-dark" />
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-radio-canada text-[18px] font-medium leading-normal text-dark">
                      {t("contact.location.label")}
                    </h3>
                    <a
                      href="https://maps.google.com/?q=322+Scarlett+Rd,+Toronto,+ON+M9A+4S4,+Canada"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whitespace-pre-line font-inter text-[16px] font-normal leading-normal text-dark transition-colors duration-300 hover:text-goldBase"
                    >
                      {t("contact.location.address")}
                    </a>
                  </div>
                </div>

                {/* Social Media */}
                <div className="flex items-center justify-end gap-3 w-[94px]">
                  <a
                    href="https://instagram.com/scarlettohairsalon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark transition-colors duration-300 hover:text-goldBase"
                    aria-label="Instagram"
                  >
                    <InstaIcon className="h-6 w-6" />
                  </a>
                  <a
                    href="https://facebook.com/scarlettohairsalon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark transition-colors duration-300 hover:text-goldBase"
                    aria-label="Facebook"
                  >
                    <FacebookIcon className="h-6 w-6" />
                  </a>
                </div>
              </div>

              {/* Map Column */}
              <div className="relative h-[276px] flex-1 overflow-hidden rounded-lg">
                <iframe
                  src="https://www.google.com/maps?q=322+Scarlett+Rd,+Toronto,+ON+M9A+4S4,+Canada&hl=en&output=embed"
                  width="600"
                  height="450"
                  style={{ border: "0" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>
            </div>

            {/* Second row: Working Hours */}
            <div className="flex items-start gap-3">
              <HoursIcon className="h-6 w-6 shrink-0 text-dark" />
              <div className="flex flex-col gap-5">
                <h3 className="font-radio-canada text-[18px] font-medium leading-normal text-dark">
                  {t("contact.hours.title")}
                </h3>
                <div className="flex flex-col gap-3.5">
                  {workingHours.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-5"
                    >
                      <span className="font-inter min-w-[89px] text-[16px] font-normal leading-normal text-dark">
                        {item.day}
                      </span>
                      <span className="font-inter text-[16px] font-normal leading-normal text-dark">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Layout - Original */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1fr_1.5fr] lg:gap-12">
              {/* Contacts Column */}
              <div className="flex flex-col gap-6">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <PhoneNumber className="h-6 w-6 shrink-0 text-dark" />
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-radio-canada text-[18px] font-medium leading-normal text-dark">
                      {t("contact.phone.label")}
                    </h3>
                    <a
                      href={`tel:${t("contact.phone.number")}`}
                      className="font-inter text-[16px] font-normal leading-normal text-dark transition-colors duration-300 hover:text-goldBase"
                    >
                      {t("contact.phone.display")}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <MailIcon className="h-6 w-6 shrink-0 text-dark" />
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-radio-canada text-[18px] font-medium leading-normal text-dark">
                      {t("contact.email.label")}
                    </h3>
                    <a
                      href={`mailto:${t("contact.email.address")}`}
                      className="font-inter text-[16px] font-normal leading-normal text-dark transition-colors duration-300 hover:text-goldBase"
                    >
                      {t("contact.email.address")}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3">
                  <LocationIcon className="h-6 w-6 shrink-0 text-dark" />
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-radio-canada text-[18px] font-medium leading-normal text-dark">
                      {t("contact.location.label")}
                    </h3>
                    <a
                      href="https://maps.google.com/?q=322+Scarlett+Rd,+Toronto,+ON+M9A+4S4,+Canada"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whitespace-pre-line font-inter text-[16px] font-normal leading-normal text-dark transition-colors duration-300 hover:text-goldBase"
                    >
                      {t("contact.location.address")}
                    </a>
                  </div>
                </div>

                {/* Social Media */}
                <div className="flex items-center gap-3">
                  <a
                    href="https://instagram.com/scarlettohairsalon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark transition-colors duration-300 hover:text-goldBase"
                    aria-label="Instagram"
                  >
                    <InstaIcon className="h-6 w-6" />
                  </a>
                  <a
                    href="https://facebook.com/scarlettohairsalon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark transition-colors duration-300 hover:text-goldBase"
                    aria-label="Facebook"
                  >
                    <FacebookIcon className="h-6 w-6" />
                  </a>
                </div>
              </div>

              {/* Working Hours Column */}
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-3">
                  <HoursIcon className="h-6 w-6 shrink-0 text-dark" />
                  <div className="flex flex-col gap-5">
                    <h3 className="font-radio-canada text-[18px] font-medium leading-normal text-dark">
                      {t("contact.hours.title")}
                    </h3>
                    <div className="flex flex-col gap-3.5">
                      {workingHours.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-5"
                        >
                          <span className="font-inter min-w-[90px] text-[16px] font-normal leading-normal text-dark">
                            {item.day}
                          </span>
                          <span className="font-inter text-[16px] font-normal leading-normal text-dark">
                            {item.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Column */}
              <div className="relative h-[300px] w-full overflow-hidden rounded-lg lg:h-[400px]">
                <iframe
                  src="https://www.google.com/maps?q=322+Scarlett+Rd,+Toronto,+ON+M9A+4S4,+Canada&hl=en&output=embed"
                  width="600"
                  height="450"
                  style={{ border: "0" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
