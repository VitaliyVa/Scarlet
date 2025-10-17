import { LanguageSwitcher } from '@/features/LanguageSwitcher'
import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Features/LanguageSwitcher',
  component: LanguageSwitcher,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    currentLocale: {
      control: 'select',
      options: ['en', 'uk'],
      description: 'Current selected language',
    },
  },
} satisfies Meta<typeof LanguageSwitcher>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    currentLocale: 'en',
  },
}

export const Ukrainian: Story = {
  args: {
    currentLocale: 'uk',
  },
}

export const WithCustomClass: Story = {
  args: {
    currentLocale: 'en',
    className: 'border border-accent p-2 rounded',
  },
}
