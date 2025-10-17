'use client'

import { Section } from '@/shared/ui/base'
import { Arrow } from '@/shared/assets/icons/Arrow'
import { PlusIcon } from '@/shared/assets/icons/PlusIcon'
import { VisitingIcon } from '@/shared/assets/icons/VisitingIcon'
import { BookingIcon } from '@/shared/assets/icons/BookingIcon'
import { ServicesIcon } from '@/shared/assets/icons/ServicesIcon'
import { TreatmentsIcon } from '@/shared/assets/icons/TreatmentsIcon'
import { PoliciesIcon } from '@/shared/assets/icons/PoliciesIcon'
import { CommunityIcon } from '@/shared/assets/icons/CommunityIcon'
import { PaymentsIcon } from '@/shared/assets/icons/PaymentsIcon'
import Image from 'next/image'
import React, { useState } from 'react'
import { useTranslation } from '@/shared/lib/i18n/client'
import { type Locale } from '@/shared/config/i18n'
import { cn } from '@/shared/lib/utils'

import faqImage from '@/shared/assets/images/faq/faq-salon-photo.png'

interface FAQSectionProps {
  locale: Locale
}

const categoryIcons = {
  visiting: VisitingIcon,
  booking: BookingIcon,
  services: ServicesIcon,
  treatments: TreatmentsIcon,
  policies: PoliciesIcon,
  community: CommunityIcon,
  payments: PaymentsIcon,
}

type CategoryKey = keyof typeof categoryIcons

interface FAQItemProps {
  categoryKey: CategoryKey
  title: string
  isOpen: boolean
  onToggle: () => void
  questions: Array<{ question: string; answer: string }>
}

interface QuestionItemProps {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

function QuestionItem({ question, answer, isOpen, onToggle }: QuestionItemProps) {
  return (
    <div className="border-b border-dark/20">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-dark/5"
      >
        <span className="font-radio-canada text-[14px] font-medium leading-normal text-dark md:text-[16px]">
          {question}
        </span>
        <PlusIcon
          className={cn(
            'h-5 w-5 shrink-0 rotate-90 text-dark transition-transform duration-300',
            isOpen && '-rotate-45'
          )}
        />
      </button>

      {/* Answer Content */}
      <div
        className={cn(
          'grid transition-all duration-300 ease-in-out',
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-5">
            <p className="font-inter text-[14px] font-normal leading-normal text-dark">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function FAQItem({ categoryKey, title, isOpen, onToggle, questions }: FAQItemProps) {
  const Icon = categoryIcons[categoryKey]
  const [openQuestionIndex, setOpenQuestionIndex] = React.useState<number | null>(null)

  return (
    <div className="border-b border-dark/20 py-5">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-3.5 py-5 text-left transition-colors hover:bg-dark/5"
      >
        <div className="flex items-center gap-3">
          <Icon className="h-6 w-6 shrink-0 text-dark" />
          <span className="font-radio-canada text-[18px] font-medium leading-normal text-dark md:text-[20px]">
            {title}
          </span>
        </div>
        <Arrow
          className={cn(
            'h-5 w-5 shrink-0 rotate-180 text-dark transition-transform duration-300',
            isOpen && '-rotate-0'
          )}
        />
      </button>

      {/* Accordion Content */}
      <div
        className={cn(
          'grid transition-all duration-300 ease-in-out',
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col">
            {questions.map((item, index) => (
              <QuestionItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openQuestionIndex === index}
                onToggle={() => setOpenQuestionIndex(openQuestionIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function FAQSection({ locale }: FAQSectionProps) {
  const { t } = useTranslation(locale, 'faq')
  const [openCategory, setOpenCategory] = useState<CategoryKey | null>(null)

  const categories: CategoryKey[] = [
    'visiting',
    'booking',
    'services',
    'treatments',
    'policies',
    'community',
    'payments',
  ]

  const handleToggle = (category: CategoryKey) => {
    setOpenCategory(openCategory === category ? null : category)
  }

  return (
    <Section className="relative bg-white py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex justify-between flex-col gap-10 md:flex-row md:gap-8">
          {/* Left Column - Text and FAQ */}
          <div className="flex w-full flex-col gap-10 md:w-[760px]">
            {/* Header */}
            <div className="flex flex-col gap-4 md:gap-8">
              <h1 className="font-radio-canada text-[32px] font-normal leading-normal text-dark md:text-[60px]">
                {t('hero.title')}
              </h1>
              <div className="flex flex-col gap-4">
                <p className="font-geologica text-[14px] font-light leading-normal text-dark md:text-[16px]">
                  {t('hero.description')}
                </p>
                <p className="font-geologica text-[14px] font-light leading-normal text-dark md:text-[16px]">
                  {t('hero.subtitle')}
                </p>
              </div>
            </div>

            {/* Image - Mobile only */}
            <div className="relative h-[300px] w-full shrink-0 overflow-hidden rounded-lg md:hidden">
              <Image
                src={faqImage}
                alt="Salon interior"
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>

            {/* FAQ Categories */}
            <div className="flex flex-col">
              {categories.map((category) => (
                <FAQItem
                  key={category}
                  categoryKey={category}
                  title={t(`categories.${category}.title`)}
                  isOpen={openCategory === category}
                  onToggle={() => handleToggle(category)}
                  questions={t(`categories.${category}.questions`, {
                    returnObjects: true,
                  }) as Array<{ question: string; answer: string }>}
                />
              ))}
            </div>
          </div>

          {/* Right Column - Image - Desktop only */}
          <div className="hidden relative h-[612px] w-[408px] shrink-0 overflow-hidden rounded-lg md:block">
            <Image
              src={faqImage}
              alt="Salon interior"
              fill
              className="object-cover"
              sizes="408px"
            />
          </div>
        </div>
      </div>
    </Section>
  )
}

