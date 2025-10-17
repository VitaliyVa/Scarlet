'use client'

import { Section } from '@/shared/ui/base'
import { Button } from '@/shared/ui/base'
import { FloatingInput, PhoneInput } from '@/shared/ui/base/Inputs'
import { useState } from 'react'
import { useTranslation } from '@/shared/lib/i18n/client'
import { type Locale } from '@/shared/config/i18n'

interface JoinTeamSectionProps {
  locale: Locale
}

// Типи для форми
export interface JoinTeamFormData {
  fullName: string
  email: string
  phone: string
  resumeLink: string
  portfolioLink: string
  comment: string
}

interface FormErrors {
  fullName?: string
  email?: string
  phone?: string
  resumeLink?: string
  portfolioLink?: string
  comment?: string
}

// Валідація email
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Валідація телефону (10 цифр після +1)
const validatePhone = (phone: string): boolean => {
  const digitsOnly = phone.replace(/\D/g, '')
  return digitsOnly.length === 11 && digitsOnly.startsWith('1')
}

// Валідація URL
const validateUrl = (url: string): boolean => {
  if (!url) return true // Опціональне поле
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export function JoinTeamSection({ locale }: JoinTeamSectionProps) {
  const { t } = useTranslation(locale, 'team')

  const [formData, setFormData] = useState<JoinTeamFormData>({
    fullName: '',
    email: '',
    phone: '',
    resumeLink: '',
    portfolioLink: '',
    comment: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (field: keyof JoinTeamFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
    // Очищуємо помилку при зміні поля
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = t('joinTeam.validation.required')
    }

    if (!formData.email.trim()) {
      newErrors.email = t('joinTeam.validation.required')
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t('joinTeam.validation.invalidEmail')
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t('joinTeam.validation.required')
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = t('joinTeam.validation.invalidPhone')
    }

    if (formData.resumeLink && !validateUrl(formData.resumeLink)) {
      newErrors.resumeLink = t('joinTeam.validation.invalidUrl')
    }

    if (formData.portfolioLink && !validateUrl(formData.portfolioLink)) {
      newErrors.portfolioLink = t('joinTeam.validation.invalidUrl')
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // TODO: Замінити на реальний API endpoint
      // const response = await fetch('/api/join-team', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(formData),
      // })
      //
      // if (!response.ok) {
      //   throw new Error('Failed to submit form')
      // }

      // Симуляція API запиту
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log('Form submitted:', formData)

      // Очищуємо форму після успішної відправки
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        resumeLink: '',
        portfolioLink: '',
        comment: '',
      })

      // TODO: Показати success notification
      alert('Thank you! Your application has been sent successfully.')
    } catch (error) {
      console.error('Error submitting form:', error)
      // TODO: Показати error notification
      alert('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Section className="relative bg-dark py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-16 lg:gap-20">
          {/* Left Column - Text Content */}
          <div className="flex w-full flex-col gap-6 md:w-1/2">
            <h2 className="font-radio-canada text-[32px] font-normal leading-normal text-white md:text-[42px]">
              {t('joinTeam.title')}
              <span
                className="bg-clip-text"
                style={{
                  background: 'var(--gold)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {t('joinTeam.titleHighlight')}
              </span>
            </h2>
            <p className="font-inter text-[14px] font-normal leading-normal text-white">
              {t('joinTeam.description')}
            </p>
            <p className="font-inter text-[14px] font-normal leading-normal text-white">
              {t('joinTeam.subtitle')}
            </p>
          </div>

          {/* Right Column - Form */}
          <div className="w-full md:w-1/2">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Full Name */}
              <FloatingInput
                label={t('joinTeam.form.fullName')}
                value={formData.fullName}
                onChange={handleChange('fullName')}
                error={errors.fullName}
                type="text"
              />

              {/* Email & Phone */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
                <FloatingInput
                  label={t('joinTeam.form.email')}
                  value={formData.email}
                  onChange={handleChange('email')}
                  error={errors.email}
                  type="email"
                />
                <PhoneInput
                  label={t('joinTeam.form.phone')}
                  value={formData.phone}
                  onChange={handleChange('phone')}
                  error={errors.phone}
                />
              </div>

              {/* Resume Link & Portfolio Link */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
                <FloatingInput
                  label={t('joinTeam.form.resumeLink')}
                  value={formData.resumeLink}
                  onChange={handleChange('resumeLink')}
                  error={errors.resumeLink}
                  type="url"
                />
                <FloatingInput
                  label={t('joinTeam.form.portfolioLink')}
                  value={formData.portfolioLink}
                  onChange={handleChange('portfolioLink')}
                  error={errors.portfolioLink}
                  type="url"
                />
              </div>

              {/* Comment */}
              <FloatingInput
                label={t('joinTeam.form.comment')}
                value={formData.comment}
                onChange={handleChange('comment')}
                error={errors.comment}
                isTextArea
                rows={3}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                variant="default"
                isDisabled={isSubmitting}
                className="w-fit text-[16px] font-normal"
              >
                {isSubmitting ? 'Sending...' : t('joinTeam.form.submitButton')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </Section>
  )
}

