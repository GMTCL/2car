import { usePathname, useRouter } from 'next/navigation'
import Image from 'next/image'
import { useEffect, useState } from 'react';
import { Car, Calendar, RotateCcw, FolderTree, CarFront, FileText, BarChart3, Package, Tag, FileCheck, UserPlusIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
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
    ArrowPathIcon,
    ShieldCheckIcon,
    ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline'

export const iconsMap = {
    // lucide-react icons
    Car,
    RotateCcw,
    FolderTree,
    CarFront,
    FileText,
    BarChart3,
    Package,
    Tag,
    FileCheck,
    UserPlusIcon,

    // heroicons (ใช้ PascalCase ตามชื่อ import)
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
    PrinterIcon,
    ArrowPathIcon,
    ShieldCheckIcon,
    ArrowRightOnRectangleIcon
};

export default function SidebarContent() {
    const router = useRouter()
    const pathname = usePathname()
    const { logout, user } = useAuth();
    const [navigation, setNavigation] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [openSubMenu, setOpenSubMenu] = useState({});

    const toggleSubMenu = (id) => {
        const item = navigation.find(i => i.id === id);
        if (!item) return;

        if (item.children.length === 0) {
            router.push(item.href);
        } else {
            setOpenSubMenu(prev => ({ ...prev, [id]: !prev[id] }));
        }
    };

    const handleLogout = () => {
        logout();
    };

    function classNames(...classes) {
        return classes.filter(Boolean).join(' ')
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                // ดึง token จาก localStorage
                const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user')) : null;
                const token = user?.token;

                if (!token) {
                    console.log('No token found, using default menu');
                    setNavigation([
                        {
                            id: 'dashboard',
                            name: 'Dashboard',
                            href: '/dashboard',
                            icon: 'ChartPieIcon',
                            children: []
                        },
                        {
                            id: 'booking',
                            name: 'Booking',
                            href: '/booking',
                            icon: 'CalendarIcon',
                            children: []
                        },
                        {
                            id: 'cars',
                            name: 'Cars',
                            href: '/cars',
                            icon: 'Car',
                            children: []
                        }
                    ]);
                    setIsLoading(true);
                    return;
                }

                const resp = await fetch('http://localhost:7200/api/v1/admin/menu', {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!resp.ok) {
                    console.log('Menu fetch failed, using default menu');
                    setNavigation([
                        {
                            id: 'dashboard',
                            name: 'Dashboard',
                            href: '/dashboard',
                            icon: 'ChartPieIcon',
                            children: []
                        },
                        {
                            id: 'booking',
                            name: 'Booking',
                            href: '/booking',
                            icon: 'CalendarIcon',
                            children: []
                        },
                        {
                            id: 'cars',
                            name: 'Cars',
                            href: '/cars',
                            icon: 'Car',
                            children: []
                        }
                    ]);
                    setIsLoading(true);
                    return;
                }

                const result = await resp.json();

                if (!result.data || !Array.isArray(result.data)) {
                    console.log('Invalid menu data, using default menu');
                    setNavigation([
                        {
                            id: 'dashboard',
                            name: 'Dashboard',
                            href: '/dashboard',
                            icon: 'ChartPieIcon',
                            children: []
                        },
                        {
                            id: 'booking',
                            name: 'Booking',
                            href: '/booking',
                            icon: 'CalendarIcon',
                            children: []
                        },
                        {
                            id: 'cars',
                            name: 'Cars',
                            href: '/cars',
                            icon: 'Car',
                            children: []
                        }
                    ]);
                    setIsLoading(true);
                    return;
                }

                const menuItems = result.data;
                const menuMap = {};

                menuItems.forEach(item => {
                    menuMap[item.id] = { ...item, children: [] };
                });

                const tree = [];
                menuItems.forEach(item => {
                    if (item.parent_id && menuMap[item.parent_id]) {
                        menuMap[item.parent_id].children.push(menuMap[item.id]);
                    } else if (!item.parent_id) {
                        tree.push(menuMap[item.id]);
                    }
                });

                setNavigation(tree);
                setIsLoading(true);
            } catch (error) {
                console.error('Error fetching menu:', error);
                // Use default menu on error
                setNavigation([
                    {
                        id: 'dashboard',
                        name: 'Dashboard',
                        href: '/dashboard',
                        icon: 'ChartPieIcon',
                        children: []
                    },
                    {
                        id: 'booking',
                        name: 'Booking',
                        href: '/booking',
                        icon: 'CalendarIcon',
                        children: []
                    },
                    {
                        id: 'cars',
                        name: 'Cars',
                        href: '/cars',
                        icon: 'Car',
                        children: []
                    }
                ]);
                setIsLoading(true);
            }
        };

        fetchData();
    }, []);

    return (
        isLoading ? (
            <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-6 pb-4">
                <div className="flex h-16 shrink-0 items-center">
                    <Image src="/logo.png" width={512} height={512} className="mx-auto h-16 w-auto" alt="app-logo" />
                </div>
                <nav className="flex flex-1 flex-col">
                    <ul className="flex flex-1 flex-col gap-y-2">
                        {navigation.map((item) => {
                            const IconComponent = iconsMap[item.icon] || HomeIcon;

                            return (
                                <li key={item.id}>
                                    <div>
                                        <button
                                            onClick={() => toggleSubMenu(item.id)}
                                            className={classNames(
                                                'group flex w-full items-center gap-x-3 rounded-md p-2 text-xs font-semibold hover:cursor-pointer',
                                                pathname === item.href ? 'bg-gray-50 text-[#ff6f08]' : 'text-gray-700 hover:bg-gray-50 hover:text-[#ff6f08]'
                                            )}
                                        >
                                            <IconComponent className={classNames('h-4 w-4  group-hover:text-[#ff6f08]', pathname === item.href ? 'bg-gray-50 text-[#ff6f08]' : 'text-gray-700 hover:bg-gray-50 hover:text-[#ff6f08]')} />
                                            {item.name}
                                            {item.children.length > 0 && (
                                                <span className="ml-auto text-gray-400 group-hover:text-[#ff6f08]">
                                                    {openSubMenu[item.id] ? (
                                                        <ChevronDownIcon className="h-6 w-4 text-gray-400 group-hover:text-[#ff6f08]" />
                                                    ) : (
                                                        <ChevronRightIcon className="h-6 w-4 text-gray-400 group-hover:text-[#ff6f08]" />
                                                    )}
                                                </span>
                                            )}
                                        </button>

                                        {openSubMenu[item.id] && item.children.length > 0 && (
                                            <ul className="mt-2 space-y-1  pl-5">
                                                {item.children.map((child) => {
                                                    const ChildIcon = iconsMap[child.icon] || HomeIcon;
                                                    return (
                                                        <li key={child.id}>
                                                            <a
                                                                href={child.href}
                                                                className={classNames(
                                                                    'group flex w-full items-center gap-x-3 rounded-md p-2 text-xs font-semibold',
                                                                    pathname === child.href ? 'bg-gray-50 text-[#ff6f08]' : 'text-gray-700 hover:bg-gray-50 hover:text-[#ff6f08]'
                                                                )}
                                                            >
                                                                <ChildIcon className={classNames('h-4 w-4  group-hover:text-[#ff6f08]', pathname === child.href ? 'bg-gray-50 text-[#ff6f08]' : 'text-gray-700 hover:bg-gray-50 hover:text-[#ff6f08]')} />
                                                                {child.name}
                                                            </a>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        )}
                                    </div>
                                </li>
                            )
                        })}
                        <li className="mt-auto">
                            <a href="#" className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-[#ff6f08]">
                                <Cog6ToothIcon className="h-6 w-6 text-gray-400 group-hover:text-[#ff6f08]" />
                                Settings
                            </a>
                        </li>
                        <li>
                            <button
                                onClick={handleLogout}
                                className="group -mx-2 flex w-full gap-x-3 rounded-md p-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-[#ff6f08]"
                            >
                                <ArrowRightOnRectangleIcon className="h-6 w-6 text-gray-400 group-hover:text-[#ff6f08]" />
                                ออกจากระบบ
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        ) : (
            <div className="p-4 text-gray-500">Loading...</div>
        )
    );
}