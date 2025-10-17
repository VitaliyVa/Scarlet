import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import { Popover } from '../base/Popover'

const meta: Meta<typeof Popover> = {
  title: 'Base/Popover',
  component: Popover,
}
export default meta

type Story = StoryObj<typeof Popover>

export const Basic: Story = {
  render: (args) => (
    <Popover
      trigger={<button className="px-4 py-2 rounded bg-accent text-white">Відкрити Popover</button>}
    >
      <div className="text-center py-4">Контент поповера</div>
    </Popover>
  ),
  args: {},
}
