import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import { Button } from '../base/Buttons/Button'
import { NotificationContainer, showNotification } from '../base/Notification'

const meta: Meta = {
  title: 'Base/Notification',
  component: NotificationContainer,
}
export default meta

type Story = StoryObj

export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <NotificationContainer />
      <Button onClick={() => showNotification('Info повідомлення', 'info')}>Info</Button>
      <Button onClick={() => showNotification('Успіх!', 'success')}>Success</Button>
      <Button onClick={() => showNotification('Попередження!', 'warning')}>Warning</Button>
      <Button onClick={() => showNotification('Помилка!', 'error')}>Error</Button>
    </div>
  ),
}
