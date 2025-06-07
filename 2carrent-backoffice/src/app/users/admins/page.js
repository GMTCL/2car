'use client';

import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { 
  PlusIcon, 
  PencilSquareIcon, 
  TrashIcon, 
  KeyIcon,
  ShieldCheckIcon,
  ClockIcon,
  UserCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  XMarkIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { Sidebar } from '@/components/Sidebar';
import { Navigation } from '@/components/Navbar';

export default function AdminManagementPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [newAdmin, setNewAdmin] = useState({
    name: '',
    email: '',
    role: 'Admin',
    password: '',
    confirmPassword: ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [admins, setAdmins] = useState([
    {
      id: 1,
      name: 'สมชาย ใจดี',
      email: 'somchai@example.com',
      role: 'Super Admin',
      status: 'active',
      lastLogin: '2024-03-20 14:30:00',
      online: true
    },
    // เพิ่มข้อมูลตัวอย่างอื่นๆ ตามต้องการ
  ]);

  const handleAddAdmin = (e) => {
    e.preventDefault();
    if (newAdmin.password !== newAdmin.confirmPassword) {
      alert('รหัสผ่านไม่ตรงกัน');
      return;
    }
    const admin = {
      id: admins.length + 1,
      name: newAdmin.name,
      email: newAdmin.email,
      role: newAdmin.role,
      status: 'active',
      lastLogin: new Date().toLocaleString(),
      online: false
    };
    setAdmins([...admins, admin]);
    setIsAddModalOpen(false);
    setNewAdmin({
      name: '',
      email: '',
      role: 'Admin',
      password: '',
      confirmPassword: ''
    });
  };

  const handleEditAdmin = (e) => {
    e.preventDefault();
    const updatedAdmins = admins.map(admin => 
      admin.id === selectedAdmin.id ? { ...admin, ...selectedAdmin } : admin
    );
    setAdmins(updatedAdmins);
    setIsEditModalOpen(false);
    setSelectedAdmin(null);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('รหัสผ่านใหม่ไม่ตรงกัน');
      return;
    }
    // TODO: Add API call to change password
    setIsChangePasswordModalOpen(false);
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const handleDeleteAdmin = () => {
    const updatedAdmins = admins.filter(admin => admin.id !== selectedAdmin.id);
    setAdmins(updatedAdmins);
    setIsDeleteModalOpen(false);
    setSelectedAdmin(null);
  };

  const openEditModal = (admin) => {
    setSelectedAdmin({...admin});
    setIsEditModalOpen(true);
  };

  const openChangePasswordModal = (admin) => {
    setSelectedAdmin(admin);
    setIsChangePasswordModalOpen(true);
  };

  const openDeleteModal = (admin) => {
    setSelectedAdmin(admin);
    setIsDeleteModalOpen(true);
  };

  // Modal Components
  const AddEditModal = ({ isOpen, onClose, title, onSubmit, admin, isEdit = false }) => (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-md w-full rounded-lg bg-white p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <Dialog.Title className="text-xl font-semibold text-gray-900">
              {title}
            </Dialog.Title>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 transition-colors"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                ชื่อ-นามสกุล
              </label>
              <input
                type="text"
                id="name"
                value={isEdit ? admin?.name : newAdmin.name}
                onChange={(e) => isEdit 
                  ? setSelectedAdmin({...admin, name: e.target.value})
                  : setNewAdmin({...newAdmin, name: e.target.value})
                }
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-[#ff6f08] focus:outline-none focus:ring-1 focus:ring-[#ff6f08] transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                อีเมล
              </label>
              <input
                type="email"
                id="email"
                value={isEdit ? admin?.email : newAdmin.email}
                onChange={(e) => isEdit
                  ? setSelectedAdmin({...admin, email: e.target.value})
                  : setNewAdmin({...newAdmin, email: e.target.value})
                }
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-[#ff6f08] focus:outline-none focus:ring-1 focus:ring-[#ff6f08] transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                บทบาท
              </label>
              <select
                id="role"
                value={isEdit ? admin?.role : newAdmin.role}
                onChange={(e) => isEdit
                  ? setSelectedAdmin({...admin, role: e.target.value})
                  : setNewAdmin({...newAdmin, role: e.target.value})
                }
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#ff6f08] focus:outline-none focus:ring-1 focus:ring-[#ff6f08] transition-colors"
              >
                <option value="Admin">Admin</option>
                <option value="Super Admin">Super Admin</option>
              </select>
            </div>

            {!isEdit && (
              <>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    รหัสผ่าน
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={newAdmin.password}
                    onChange={(e) => setNewAdmin({...newAdmin, password: e.target.value})}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-[#ff6f08] focus:outline-none focus:ring-1 focus:ring-[#ff6f08] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                    ยืนยันรหัสผ่าน
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    value={newAdmin.confirmPassword}
                    onChange={(e) => setNewAdmin({...newAdmin, confirmPassword: e.target.value})}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-[#ff6f08] focus:outline-none focus:ring-1 focus:ring-[#ff6f08] transition-colors"
                    required
                  />
                </div>
              </>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="rounded-md bg-[#ff6f08] px-4 py-2 text-sm font-medium text-white hover:bg-[#e66600] transition-colors"
              >
                บันทึก
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );

  const ChangePasswordModal = ({ isOpen, onClose, onSubmit }) => (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-md w-full rounded-lg bg-white p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <Dialog.Title className="text-xl font-semibold text-gray-900">
              เปลี่ยนรหัสผ่าน
            </Dialog.Title>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 transition-colors"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700">
                รหัสผ่านปัจจุบัน
              </label>
              <input
                type="password"
                id="currentPassword"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-[#ff6f08] focus:outline-none focus:ring-1 focus:ring-[#ff6f08] transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">
                รหัสผ่านใหม่
              </label>
              <input
                type="password"
                id="newPassword"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-[#ff6f08] focus:outline-none focus:ring-1 focus:ring-[#ff6f08] transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="confirmNewPassword" className="block text-sm font-medium text-gray-700">
                ยืนยันรหัสผ่านใหม่
              </label>
              <input
                type="password"
                id="confirmNewPassword"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-[#ff6f08] focus:outline-none focus:ring-1 focus:ring-[#ff6f08] transition-colors"
                required
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="rounded-md bg-[#ff6f08] px-4 py-2 text-sm font-medium text-white hover:bg-[#e66600] transition-colors"
              >
                บันทึก
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );

  const DeleteModal = ({ isOpen, onClose, onConfirm, admin }) => (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-md w-full rounded-lg bg-white p-6 shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-shrink-0">
              <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
            </div>
            <Dialog.Title className="text-xl font-semibold text-gray-900">
              ยืนยันการลบผู้ดูแลระบบ
            </Dialog.Title>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-500">
              คุณต้องการลบผู้ดูแลระบบ <span className="font-medium text-gray-900">{admin?.name}</span> ออกจากระบบใช่หรือไม่?
              การดำเนินการนี้ไม่สามารถย้อนกลับได้
            </p>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              ยกเลิก
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
            >
              ลบ
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );

  return (
    <div>
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="lg:pl-72">
        <Navigation setSidebarOpen={setSidebarOpen} />
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="sm:flex sm:items-center">
            <div className="sm:flex-auto">
              <h1 className="text-2xl font-semibold text-gray-900">จัดการผู้ดูแลระบบ</h1>
              <p className="mt-2 text-sm text-gray-700">
                รายการผู้ดูแลระบบทั้งหมดในระบบ พร้อมการจัดการสิทธิ์และสถานะ
              </p>
            </div>
            <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center rounded-md bg-[#ff6f08] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#e66600] transition-colors"
              >
                <PlusIcon className="h-5 w-5 mr-2" />
                เพิ่มผู้ดูแลระบบ
              </button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white overflow-hidden shadow rounded-lg transition-shadow hover:shadow-md">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <UserCircleIcon className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">ผู้ดูแลระบบทั้งหมด</dt>
                      <dd className="text-lg font-medium text-gray-900">{admins.length} คน</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg transition-shadow hover:shadow-md">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <CheckCircleIcon className="h-6 w-6 text-green-400" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">ออนไลน์</dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {admins.filter(admin => admin.online).length} คน
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg transition-shadow hover:shadow-md">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <ShieldCheckIcon className="h-6 w-6 text-blue-400" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Super Admin</dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {admins.filter(admin => admin.role === 'Super Admin').length} คน
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg transition-shadow hover:shadow-md">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <ClockIcon className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">เข้าสู่ระบบล่าสุด</dt>
                      <dd className="text-sm font-medium text-gray-900">
                        {admins[0]?.lastLogin || 'ไม่มีข้อมูล'}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="mt-8 flow-root">
            <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
              <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                  <table className="min-w-full divide-y divide-gray-300">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                          ชื่อ-นามสกุล
                        </th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                          อีเมล
                        </th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                          บทบาท
                        </th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                          สถานะ
                        </th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                          เข้าสู่ระบบล่าสุด
                        </th>
                        <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                          <span className="sr-only">จัดการ</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {admins.map((admin) => (
                        <tr key={admin.id} className="hover:bg-gray-50 transition-colors">
                          <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                            <div className="flex items-center">
                              <div className="h-10 w-10 flex-shrink-0">
                                <UserCircleIcon className="h-10 w-10 text-gray-400" />
                              </div>
                              <div className="ml-4">
                                <div className="font-medium text-gray-900">{admin.name}</div>
                              </div>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{admin.email}</td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{admin.role}</td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm">
                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              admin.status === 'active' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {admin.status === 'active' ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                            </span>
                            {admin.online && (
                              <span className="ml-2 inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                                ออนไลน์
                              </span>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{admin.lastLogin}</td>
                          <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                            <div className="flex justify-end space-x-2">
                              <button
                                type="button"
                                onClick={() => openEditModal(admin)}
                                className="text-[#ff6f08] hover:text-[#e66600] transition-colors"
                                title="แก้ไข"
                              >
                                <PencilSquareIcon className="h-5 w-5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => openChangePasswordModal(admin)}
                                className="text-blue-600 hover:text-blue-800 transition-colors"
                                title="เปลี่ยนรหัสผ่าน"
                              >
                                <KeyIcon className="h-5 w-5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => openDeleteModal(admin)}
                                className="text-red-600 hover:text-red-800 transition-colors"
                                title="ลบ"
                              >
                                <TrashIcon className="h-5 w-5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddEditModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="เพิ่มผู้ดูแลระบบ"
        onSubmit={handleAddAdmin}
        admin={newAdmin}
      />

      <AddEditModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedAdmin(null);
        }}
        title="แก้ไขผู้ดูแลระบบ"
        onSubmit={handleEditAdmin}
        admin={selectedAdmin}
        isEdit={true}
      />

      <ChangePasswordModal
        isOpen={isChangePasswordModalOpen}
        onClose={() => {
          setIsChangePasswordModalOpen(false);
          setSelectedAdmin(null);
          setPasswordData({
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
          });
        }}
        onSubmit={handleChangePassword}
      />

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedAdmin(null);
        }}
        onConfirm={handleDeleteAdmin}
        admin={selectedAdmin}
      />
    </div>
  );
} 