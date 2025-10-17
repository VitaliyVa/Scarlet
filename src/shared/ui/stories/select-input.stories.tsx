import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import { Arrow } from '../../assets/icons/Arrow'
import { SelectInput, SelectInputProps } from '../base/Inputs/SelectInput'

const meta: Meta<typeof SelectInput> = {
  title: 'UI/SelectInput',
  component: SelectInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isRequired: { control: 'boolean' },
    isDisabled: { control: 'boolean' },
    error: { control: 'boolean' },
    placeholder: { control: 'text' },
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

const options = [
  { value: 'studio', label: 'Studio' },
  { value: '1br', label: '1 Bedroom' },
  { value: '2br', label: '2 Bedrooms' },
  { value: '3br', label: '3 Bedrooms' },
  { value: '4br', label: '4+ Bedrooms' },
  { value: 'commercial', label: 'Commercial' },
]

const optionsWithIcon = [
  { value: 'studio', label: 'Studio', icon: <Arrow /> },
  { value: '1br', label: '1 Bedroom', icon: <Arrow /> },
  { value: '2br', label: '2 Bedrooms', icon: <Arrow /> },
  { value: '3br', label: '3 Bedrooms', icon: <Arrow /> },
  { value: '4br', label: '4+ Bedrooms', icon: <Arrow /> },
  { value: 'commercial', label: 'Commercial', icon: <Arrow /> },
]

export const Default: Story = {
  args: {
    options,
    placeholder: 'Move Size',
    widthClassName: 'w-[300px]',
  },
}

export const Required: Story = {
  args: {
    options,
    isRequired: true,
    placeholder: 'Move Size',
    widthClassName: 'w-[300px]',
  },
}

export const Disabled: Story = {
  args: {
    options,
    isDisabled: true,
    placeholder: 'Move Size',
    widthClassName: 'w-[300px]',
  },
}

export const Error: Story = {
  args: {
    options,
    error: true,
    placeholder: 'Move Size',
    widthClassName: 'w-[300px]',
  },
}

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<(typeof options)[0] | null>(options[0])
    return (
      <SelectInput
        {...args}
        options={options}
        value={value}
        onChange={(opt) => setValue(opt)}
        className="w-[300px]"
      />
    )
  },
  args: {
    options,
    placeholder: 'Move Size',
    widthClassName: 'w-[300px]',
  },
}

export const WithIcon: Story = {
  args: {
    options: optionsWithIcon,
    placeholder: 'Move Size',
    widthClassName: 'w-[300px]',
  },
}
