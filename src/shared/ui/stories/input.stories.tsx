import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import { Input } from '../base/Inputs/Input'

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isRequired: { control: 'boolean' },
    isDisabled: { control: 'boolean' },
    error: { control: 'boolean' },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    type: { control: { type: 'select' }, options: ['text', 'email', 'password', 'number'] },
  },
  decorators: [
    (Story) => (
      <div className="max-w-[500px] w-full">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'Введіть імʼя',
  },
}

export const Required: Story = {
  args: {
    placeholder: 'Введіть email',
    isRequired: true,
  },
}

export const Disabled: Story = {
  args: {
    placeholder: 'Введіть телефон',
    isDisabled: true,
  },
}

export const Error: Story = {
  args: {
    placeholder: 'Введіть пароль',
    error: true,
    type: 'password',
  },
}

export const Controlled: Story = {
  render: (args: React.ComponentProps<typeof Input>) => {
    const [value, setValue] = React.useState('')
    return (
      <Input
        {...args}
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
      />
    )
  },
  args: {
    placeholder: 'Введіть щось',
  },
}

export const FocusDemo: Story = {
  args: {
    placeholder: 'Наведіть і клікніть для фокусу',
  },
  parameters: {
    docs: {
      description: {
        story: 'Клікніть у поле, щоб побачити фокус-стан.',
      },
    },
  },
}
