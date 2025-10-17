import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import { Modal } from '../base/Modal'

const meta: Meta<typeof Modal> = {
  title: 'Base/Modal',
  component: Modal,
}
export default meta

type Story = StoryObj<typeof Modal>

export const Basic: Story = {
  render: (args) => {
    const [open, setOpen] = React.useState(false)
    return (
      <>
        <button className="px-4 py-2 rounded bg-accent text-white" onClick={() => setOpen(true)}>
          Відкрити модалку
        </button>
        <Modal open={open} onOpenChange={setOpen} title="Modal Title" description="Опис модалки">
          <div className="text-center py-8">Контент модалки</div>
        </Modal>
      </>
    )
  },
  args: {},
}
