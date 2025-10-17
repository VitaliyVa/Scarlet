import type { Meta, StoryObj } from '@storybook/react'
import { Arrow } from '../../assets/icons/Arrow'
import { Button } from '../base/Buttons/Button'

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'secondary', 'text'],
    },
    type: {
      control: { type: 'select' },
      options: ['button', 'submit', 'reset'],
    },
    isDisabled: {
      control: { type: 'boolean' },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Default',
    variant: 'default',
    type: 'button',
    onClick: () => alert('Button clicked!'),
  },
}

export const DefaultDisabled: Story = {
  args: {
    children: 'Default Disabled',
    variant: 'default',
    type: 'button',
    isDisabled: true,
  },
}

export const Secondary: Story = {
  args: {
    children: 'Secondary',
    variant: 'secondary',
    type: 'button',
    onClick: () => alert('Secondary clicked!'),
  },
}

export const SecondaryDisabled: Story = {
  args: {
    children: 'Secondary Disabled',
    variant: 'secondary',
    type: 'button',
    isDisabled: true,
  },
}

export const Text: Story = {
  args: {
    children: 'Text',
    variant: 'text',
    type: 'button',
    onClick: () => alert('Text clicked!'),
  },
}

export const TextDisabled: Story = {
  args: {
    children: 'Text Disabled',
    variant: 'text',
    type: 'button',
    isDisabled: true,
  },
}

export const Submit: Story = {
  args: {
    children: 'Submit',
    variant: 'default',
    type: 'submit',
  },
}

export const Reset: Story = {
  args: {
    children: 'Reset',
    variant: 'secondary',
    type: 'reset',
  },
}

// Інструкція для тесту active-стану
export const ActiveStateDemo: Story = {
  args: {
    children: 'Active (натисни і утримуй)',
    variant: 'default',
    type: 'button',
  },
  parameters: {
    docs: {
      description: {
        story: 'Натисни і утримуй кнопку, щоб побачити active-стилі.',
      },
    },
  },
}

export const Icon: Story = {
  args: {
    variant: 'icon',
    children: <Arrow />,
    'aria-label': 'Arrow',
  },
}
