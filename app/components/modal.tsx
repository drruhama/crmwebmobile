// components/Modal.tsx
'use client'

import { Dialog as Dialog2, DialogPanel, DialogTitle as DialogTitle2, Transition, TransitionChild } from '@headlessui/react'
import { Fragment, useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'

export default function Modal() {
  const [isOpenInq, setIsOpenInq] = useState(false)

  const openModalInq = () => setIsOpenInq(true)
  const closeModalInq = () => setIsOpenInq(false)

  // Optional: Manually freeze background scroll
  useEffect(() => {
    if (isOpenInq) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isOpenInq])

  return (
    <>
      <button
        onClick={openModalInq}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Update
      </button>

      <Transition appear show={isOpenInq} as={Fragment}>
        <Dialog2 as="div" className="relative z-50" onClose={closeModalInq}>
          {/* Backdrop */}
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
          </TransitionChild>
          {/* Centered Modal */}
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <TransitionChild
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <DialogPanel className="w-full max-w-md transform overflow-hidden rounded bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <DialogTitle2
                    as="h3"
                    className="text-lg font-medium leading-6 text-gray-900"
                  >
                    Modal Title
                  </DialogTitle2>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Your modal content goes here.
                    </p>
                    <Input className="border-black" placeholder="Masukan Target" />
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      className="px-4 py-2 bg-blue-600 text-white rounded"
                      onClick={closeModalInq}
                    >
                      Close
                    </button>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog2>
      </Transition>
    </>
  )
}
