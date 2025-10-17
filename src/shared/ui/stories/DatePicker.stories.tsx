import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import { DatePicker } from '../base/DatePicker'

const meta: Meta<typeof DatePicker> = {
  title: 'UI/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}
export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: (args) => {
    const [date, setDate] = React.useState<Date | null>(null)
    return <DatePicker {...args} value={date} onChange={setDate} />
  },
  args: {
    placeholder: 'Оберіть дату',
  },
}

export const Error: Story = {
  render: (args) => {
    const [date, setDate] = React.useState<Date | null>(null)
    return <DatePicker {...args} value={date} onChange={setDate} error />
  },
  args: {
    placeholder: 'З помилкою',
  },
}

export const Disabled: Story = {
  render: (args) => {
    const [date, setDate] = React.useState<Date | null>(null)
    return <DatePicker {...args} value={date} onChange={setDate} isDisabled />
  },
  args: {
    placeholder: 'Disabled',
  },
}
