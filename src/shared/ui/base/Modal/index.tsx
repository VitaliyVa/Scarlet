import { cn } from '@/shared/lib/utils'
import { Dialog, Transition } from '@headlessui/react'
import * as React from 'react'

interface ModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  children: React.ReactNode
  className?: string
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
}) => (
  <Transition show={open} as={React.Fragment}>
    <Dialog as="div" className="relative z-50" open={open} onClose={onOpenChange}>
      <Transition
        show={open}
        as={React.Fragment}
        enter="ease-out duration-200"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="ease-in duration-150"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div className="fixed inset-0 bg-black/40 transition-opacity" aria-hidden="true" />
      </Transition>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center">
          <Transition
            show={open}
            as={React.Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <Dialog.Panel
              className={cn(
                'bg-background w-full rounded-2xl py-8 px-3 shadow-xl focus:outline-none min-w-[320px] max-w-[90vw] max-h-[80vh] overflow-auto',
                className
              )}
            >
              {title && <Dialog.Title className="text-2xl font-bold mb-2">{title}</Dialog.Title>}
              {description && (
                <Dialog.Description className="mb-4 text-muted-foreground">
                  {description}
                </Dialog.Description>
              )}
              {children}
            </Dialog.Panel>
          </Transition>
        </div>
      </div>
    </Dialog>
  </Transition>
)
