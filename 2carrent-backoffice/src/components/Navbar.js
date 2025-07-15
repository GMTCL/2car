'use client';

// components/Navigation.jsx
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { BellIcon, Bars3Icon } from '@heroicons/react/24/outline'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import * as authServiceModule from '../services/auth.service'
const authService = authServiceModule.default || authServiceModule.authService

const userNavigation = [
  { name: 'โปรไฟล์', href: '/profile' },
  { name: 'ออกจากระบบ', href: '#' },
]

export function Navigation({ setSidebarOpen, backButton }) {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser.user);
    }
  }, []);

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  const handleNavigation = (item) => {
    if (item.name === 'ออกจากระบบ') {
      handleLogout();
    } else {
      router.push(item.href);
    }
  };

  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <button onClick={() => setSidebarOpen(true)} className="-m-2.5 p-2.5 text-gray-700 lg:hidden">
        <Bars3Icon className="size-6" />
      </button>

      <div className="h-6 w-px bg-gray-200 lg:hidden" />

      {backButton && (
        <div className="flex items-center">
          {backButton}
        </div>
      )}

      <div className="flex flex-1 items-center justify-end gap-x-4 lg:gap-x-6">
        <button className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500">
          <BellIcon className="size-6" />
        </button>
        <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" />
        <Menu as="div" className="relative">
          <MenuButton className="-m-1.5 flex items-center p-1.5">
            <Image 
              src="/Images/app-logo.jpg" 
              width={32} 
              height={32} 
              className="size-8 rounded-full bg-gray-50" 
              alt='app-logo' 
            />
            <span className="hidden lg:flex lg:items-center">
              <span className="ml-4 text-sm/6 font-semibold text-gray-900">
                {user ? user.username : 'กำลังโหลด...'}
              </span>
              <ChevronDownIcon className="ml-2 size-5 text-gray-400" />
            </span>
          </MenuButton>
          <MenuItems className="absolute right-0 z-10 mt-2.5 w-32 rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5">
            {userNavigation.map((item) => (
              <MenuItem key={item.name}>
                <button
                  onClick={() => handleNavigation(item)}
                  className="block w-full px-3 py-1 text-left text-sm/6 text-gray-900 hover:bg-gray-50"
                >
                  {item.name}
                </button>
              </MenuItem>
            ))}
          </MenuItems>
        </Menu>
      </div>
    </div>
  )
}