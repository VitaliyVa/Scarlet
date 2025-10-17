'use client'

import { Section } from '@/shared/ui/base'
import { Button } from '@/shared/ui/base'
import { FloatingInput, PhoneInput } from '@/shared/ui/base/Inputs'
import Image from 'next/image'
import { useState } from 'react'
import consultationPhoto from '@/shared/assets/images/home/consultation-photo.png'
import { useTranslation } from '@/shared/lib/i18n/client'
import { type Locale } from '@/shared/config/i18n'

interface ConsultationSectionProps {
  locale: Locale
  phoneNumber?: string
}

// Типи для форми
export interface ConsultationFormData {
  fullName: string
  email: string
  phone: string
  comment: string
}

interface FormErrors {
  fullName?: string
  email?: string
  phone?: string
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

export function ConsultationSection({
  locale,
  phoneNumber = '+1234567890',
}: ConsultationSectionProps) {
  const { t } = useTranslation(locale, 'home')

  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    email: '',
    phone: '',
    comment: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (field: keyof ConsultationFormData) => (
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
      newErrors.fullName = t('consultation.validation.required')
    }

    if (!formData.email.trim()) {
      newErrors.email = t('consultation.validation.required')
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t('consultation.validation.invalidEmail')
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t('consultation.validation.required')
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = t('consultation.validation.invalidPhone')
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
      // const response = await fetch('/api/consultation', {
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
      //
      // const data = await response.json()

      // Симуляція API запиту
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log('Form submitted:', formData)
      
      // Очищуємо форму після успішної відправки
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        comment: '',
      })

      // TODO: Показати success notification
      alert('Thank you! Your request has been sent successfully.')
    } catch (error) {
      console.error('Error submitting form:', error)
      // TODO: Показати error notification
      alert('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`
  }

  return (
    <Section className="relative bg-dark py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:gap-12 lg:gap-16">
          {/* Photo */}
          <div className="relative h-[300px] w-full overflow-hidden rounded-lg md:h-[400px] md:flex-1">
            <Image
              src={consultationPhoto}
              alt="Hair consultation"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Form */}
          <div className="flex w-full flex-col justify-between gap-8 md:h-[400px] md:flex-1">
            {/* Header */}
            <div className="flex flex-col gap-1.5">
              <h2 className="font-radio-canada text-[32px] font-normal leading-normal text-white md:text-[42px]">
                {t('consultation.title')}
              </h2>
              <p className="font-inter text-[14px] font-normal leading-normal text-white">
                {t('consultation.description')}
              </p>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Full Name */}
              <FloatingInput
                label={t('consultation.form.fullName')}
                value={formData.fullName}
                onChange={handleChange('fullName')}
                error={errors.fullName}
                type="text"
              />

              {/* Email & Phone */}
              <div className="flex gap-7">
                <div className="flex-1">
                  <FloatingInput
                    label={t('consultation.form.email')}
                    value={formData.email}
                    onChange={handleChange('email')}
                    error={errors.email}
                    type="email"
                  />
                </div>
                <div className="flex-1">
                  <PhoneInput
                    label={t('consultation.form.phone')}
                    value={formData.phone}
                    onChange={handleChange('phone')}
                    error={errors.phone}
                  />
                </div>
              </div>

              {/* Comment */}
              <FloatingInput
                label={t('consultation.form.comment')}
                value={formData.comment}
                onChange={handleChange('comment')}
                error={errors.comment}
                isTextArea
                rows={2}
              />

              {/* Buttons */}
              <div className="flex items-center gap-6">
                <Button
                  type="submit"
                  variant="default"
                  isDisabled={isSubmitting}
                  className="flex-1 text-[16px] font-normal max-450:!text-[14px] max-450:px-3 max-450:py-2"
                >
                  {isSubmitting ? 'Sending...' : t('consultation.form.sendButton')}
                </Button>
                <span className="font-inter text-[18px] font-normal text-white max-450:text-[16px]">
                  {t('consultation.form.or')}
                </span>
                <Button
                  type="button"
                  variant="default"
                  onClick={handleCall}
                  className="flex-1 text-[16px] font-normal max-450:text-[14px] max-450:px-3 max-450:py-2"
                >
                  {t('consultation.form.callButton')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Section>
  )
}

