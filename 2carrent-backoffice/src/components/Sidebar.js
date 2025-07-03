// components/Sidebar.jsx
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'
import {
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { usePathname, useRouter } from 'next/navigation'
import SidebarContent from './SidebarContent'

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const router = useRouter()
  const pathname = usePathname()
  return (
    <>
      <Dialog open={sidebarOpen} onClose={setSidebarOpen} className="relative z-50 lg:hidden">
        <DialogBackdrop className="fixed inset-0 bg-gray-900/80" />
        <div className="fixed inset-0 flex">
          <DialogPanel className="relative mr-16 flex w-full max-w-xs flex-1">
            <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
              <button onClick={() => setSidebarOpen(false)} className="-m-2.5 p-2.5">
                <XMarkIcon className="size-6 text-white" />
              </button>
            </div>
            <SidebarContent />
          </DialogPanel>
        </div>
      </Dialog>

      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <SidebarContent />
      </div>
    </>
  )
}