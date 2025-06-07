// components/Sidebar.jsx
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'
import { Car, Calendar, RotateCcw, FolderTree, CarFront, FileText, BarChart3, Package, Tag, FileCheck, UserPlusIcon } from 'lucide-react';
import {
  XMarkIcon,
  HomeIcon,
  FolderIcon,
  Cog6ToothIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  ArrowDownOnSquareStackIcon,
  ShoppingCartIcon,
  UsersIcon,
  ChartBarIcon,
  ChatBubbleOvalLeftIcon,
  DocumentIcon,
  BuildingStorefrontIcon,
  UserIcon,
  UserGroupIcon,
  CubeIcon,
  BellAlertIcon,
  ChartPieIcon,
  DocumentDuplicateIcon,
  WrenchIcon,
  CalendarIcon,
  PrinterIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline'
import { usePathname, useRouter } from 'next/navigation'

import Image from 'next/image'
import { useState } from 'react';

const navigation = [
  {
    name: 'การจอง & การเช่า',
    href: '/booking',
    icon: Calendar,
    children: []
  },
  {
    name: 'รับรถคืน',
    href: '/return',
    icon: RotateCcw,
    children: []
  },
  {
    name: 'พนักงานรับรถ',
    href: '/staff-return',
    icon: UserIcon,
    children: [
      { name: 'รายการรับรถคืน', icon: CarFront, href: '/staff-return/list' },
      { name: 'เพิ่มข้อมูลรับรถ', icon: ArrowDownOnSquareStackIcon, href: '/staff-return/add' },
    ]
  },
  {
    name: 'จัดการประเภทรถ',
    href: '/category',
    icon: FolderTree,
    children: []
  },
  {
    name: 'จัดการรุ่นของรถ',
    href: '/car-model',
    icon: CarFront,
    children: []
  },
  {
    name: 'จัดการรถ',
    href: '/cars',
    icon: Car,
    children: []
  },
  {
    name: 'ไฟล์สัญญา',
    href: '/contract',
    icon: FileText,
    children: []
  },
  {
    name: 'รายงาน',
    href: '/reports',
    icon: BarChart3,
    children: []
  },
  {
    name: 'แพ็คเกจ',
    href: '/package',
    icon: Package,
    children: []
  },
  {
    name: 'Hot Deal',
    href: '/hotdeal',
    icon: Tag,
    children: []
  },
  {
    name: 'เงื่อนไขการเช่า',
    href: '/conditions',
    icon: FileCheck,
    children: []
  },
  {
    name: 'จัดการผู้ใช้งาน',
    href: '/users',
    icon: UserGroupIcon,
    children: [
      { name: 'ผู้ใช้งานทั่วไป', icon: UserIcon, href: '/users/customers' },
      { name: 'พนักงาน', icon: UserGroupIcon, href: '/users/staff' },
      { name: 'ผู้ดูแลระบบ', icon: Cog6ToothIcon, href: '/users/admins' },
    ]
  },
  // {
  //   name: 'จำหน่ายลูกกุ้ง',
  //   href: '#',
  //   icon: ShoppingCartIcon,
  //   children: [
  //     { name: 'จัดการออเดอร์', icon: BuildingStorefrontIcon, href: '/stock/orders' },
  //     { name: 'ลูกกุ้งที่จำหน่าย', icon: CubeIcon, href: '/stock/products' },
  //   ]
  // }         ,
  // {
  //   name: 'ข้อมูลลูกค้า',
  //   href: '#',
  //   icon: UserGroupIcon,
  //   children: [
  //     { name: 'ลูกค้า', icon: UserIcon, href: '/users/members' },
  //   ]
  // },
  // {
  //   name: 'การตลาด',
  //   href: '#',
  //   icon: ChartBarIcon,
  //   children: [
  //     { name: 'ข่าวสาร', icon: ChartPieIcon, href: '/marketing/news' },
  //     { name: 'การแจ้งเตือน', icon: BellAlertIcon, href: '/marketing/notification' },
  //   ]
  // },
  // {
  //   name: 'แชท',
  //   href: '/chat',
  //   icon: ChatBubbleOvalLeftIcon,
  //   children: []
  // },
  // {
  //   name: 'ตั่งค่า',
  //   href: '#',
  //   icon: Cog6ToothIcon,
  //   children: [
  //     { name: 'ค่ามาตราฐานแร่ธาตุ', icon: WrenchIcon, href: '/settings/minerals-salinity' },
  //     { name: 'หาค่า b กรณีที่ b ไม่มีค่า', icon: WrenchIcon, href: '/settings/find-b' },
  //     { name: 'ข้อมูลแสดงผล', icon: WrenchIcon, href: '/settings/display-data' },
  //     { name: 'แสดงความถี่', icon: WrenchIcon, href: '/settings/frequency' },
  //     { name: 'ความเสี่ยง', icon: WrenchIcon, href: '/settings/risk-message' },
  //   ]
  // },
  // {
  //   name: 'รายงาน',
  //   href: '#',
  //   icon: DocumentDuplicateIcon,
  //   children: [
  //     { name: 'รายงานแพ็คเกจ', icon: DocumentIcon, href: '/report/package' },
  //     { name: 'รายงานขายลูกกุ้ง', icon: DocumentIcon, href: '/report/sell' },
  //   ]
  // },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const router = useRouter()
  const pathname = usePathname()

  const SidebarContent = () => {
    const [openSubMenu, setOpenSubMenu] = useState({});

    const toggleSubMenu = (item) => {
      if (item.children.length === 0) {
        router.push(item.href)
      } else {
        setOpenSubMenu((prev) => ({ ...prev, [item.name]: !prev[item.name] }));
      }
    };

    return (
      <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-6 pb-4">
        <div className="flex h-16 shrink-0 items-center">
          <Image src="/Images/app-logo.jpg" width={512} height={512} className="mx-auto h-12 w-auto" alt="app-logo" />
        </div>
        <nav className="flex flex-1 flex-col">
          <ul className="flex flex-1 flex-col gap-y-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <div>
                  <button
                    onClick={() => toggleSubMenu(item)}
                    className={classNames(
                      'group flex w-full items-center gap-x-3 rounded-md p-2 text-xs font-semibold hover:cursor-pointer',
                      pathname === item.href ? 'bg-gray-50 text-[#ff6f08]' : 'text-gray-700 hover:bg-gray-50 hover:text-[#ff6f08]'
                    )}
                  >
                    <item.icon className={classNames('h-4 w-4  group-hover:text-[#ff6f08]', pathname === item.href ? 'bg-gray-50 text-[#ff6f08]' : 'text-gray-700 hover:bg-gray-50 hover:text-[#ff6f08]')} />
                    {item.name}
                    {item.children.length > 0 && (
                      <span className="ml-auto text-gray-400 group-hover:text-[#ff6f08]">
                        {openSubMenu[item.name] ?
                          <ChevronDownIcon className="h-6 w-4 text-gray-400 group-hover:text-[#ff6f08]" /> : <ChevronRightIcon className="h-6 w-4 text-gray-400 group-hover:text-[#ff6f08]" />}
                      </span>
                    )}
                  </button>
                  {openSubMenu[item.name] && item.children.length > 0 && (
                    <ul className="mt-2 space-y-1  pl-5">
                      {item.children.map((child) => (
                        <li key={child.name}>
                          <a
                            href={child.href}
                            className={classNames(
                              'group flex w-full items-center gap-x-3 rounded-md p-2 text-xs font-semibold',
                              pathname === child.href ? 'bg-gray-50 text-[#ff6f08]' : 'text-gray-700 hover:bg-gray-50 hover:text-[#ff6f08]'
                            )}
                          >
                            <child.icon className={classNames('h-4 w-4  group-hover:text-[#ff6f08]', pathname === child.href ? 'bg-gray-50 text-[#ff6f08]' : 'text-gray-700 hover:bg-gray-50 hover:text-[#ff6f08]')} />
                            {child.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
            <li className="mt-auto">
              <a href="#" className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-[#ff6f08]">
                <Cog6ToothIcon className="h-6 w-6 text-gray-400 group-hover:text-[#ff6f08]" />
                Settings
              </a>
            </li>
          </ul>
        </nav>
      </div>
    );
  };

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