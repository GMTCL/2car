import api from './axios';

const menuService = {
    // ดึงข้อมูล menu จาก API
    async getMenu() {
        try {
            const response = await api.get('/admin/menu');
            return response.data;
        } catch (error) {
            console.error('Error fetching menu:', error);
            throw error;
        }
    },

    // สร้าง fallback menu data ในกรณีที่ API ไม่ทำงาน
    getFallbackMenu() {
        return {
            data: [
                {
                    id: 'dashboard',
                    name: 'Dashboard',
                    href: '/dashboard',
                    icon: 'HomeIcon',
                    parent_id: null
                },
                {
                    id: 'cars',
                    name: 'Cars',
                    href: '/cars',
                    icon: 'Car',
                    parent_id: null
                },
                {
                    id: 'car-model',
                    name: 'Car Model',
                    href: '/car-model',
                    icon: 'CarFront',
                    parent_id: null
                },
                {
                    id: 'category',
                    name: 'Category',
                    href: '/category',
                    icon: 'FolderTree',
                    parent_id: null
                },
                {
                    id: 'booking',
                    name: 'Booking',
                    href: '/booking',
                    icon: 'Calendar',
                    parent_id: null
                },
                {
                    id: 'return',
                    name: 'Return',
                    href: '/return',
                    icon: 'RotateCcw',
                    parent_id: null
                },
                {
                    id: 'hotdeal',
                    name: 'Hot Deal',
                    href: '/hotdeal',
                    icon: 'Tag',
                    parent_id: null
                },
                {
                    id: 'package',
                    name: 'Package',
                    href: '/package',
                    icon: 'Package',
                    parent_id: null
                },
                {
                    id: 'location',
                    name: 'Location',
                    href: '/location',
                    icon: 'BuildingStorefrontIcon',
                    parent_id: null
                },
                {
                    id: 'users',
                    name: 'Users',
                    href: '/users',
                    icon: 'UsersIcon',
                    parent_id: null
                },
                {
                    id: 'reports',
                    name: 'Reports',
                    href: '/reports',
                    icon: 'ChartBarIcon',
                    parent_id: null
                },
                {
                    id: 'contract',
                    name: 'Contract',
                    href: '/contract',
                    icon: 'FileText',
                    parent_id: null
                },
                {
                    id: 'conditions',
                    name: 'Conditions',
                    href: '/conditions',
                    icon: 'FileCheck',
                    parent_id: null
                },
                {
                    id: 'profile',
                    name: 'Profile',
                    href: '/profile',
                    icon: 'UserIcon',
                    parent_id: null
                }
            ]
        };
    },

    // แปลง menu data เป็น tree structure
    buildMenuTree(menuItems) {
        if (!menuItems || !Array.isArray(menuItems)) {
            return [];
        }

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

        return tree;
    }
};

export default menuService; 