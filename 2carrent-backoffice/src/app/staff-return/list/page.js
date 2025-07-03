'use client'
import { useState } from 'react'
import { MagnifyingGlassIcon, PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import Image from 'next/image'
import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import { Dialog } from '@headlessui/react'

export default function StaffReturnList() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedReturn, setSelectedReturn] = useState(null)
  const [modalMode, setModalMode] = useState('edit') // 'edit' or 'delete'

  // Mock data - replace with actual API call
  const returns = [
    {
      id: 1,
      carImage: '/Images/car-placeholder.jpg',
      carModel: 'Toyota Camry',
      licensePlate: 'กข-1234',
      renterName: 'สมชาย ใจดี',
      rentalStartDate: '2024-03-15',
      rentalEndDate: '2024-03-20',
      returnDate: '2024-03-20',
      status: 'completed',
      staffName: 'พนักงาน 1',
      notes: 'รถสภาพดี'
    },
    {
      id: 2,
      carImage: '/Images/car-placeholder.jpg',
      carModel: 'Honda City',
      licensePlate: 'ขค-5678',
      renterName: 'สมหญิง รักดี',
      rentalStartDate: '2024-03-18',
      rentalEndDate: '2024-03-25',
      returnDate: null,
      status: 'pending',
      staffName: null,
      notes: null
    },
    // Add more mock data as needed
  ]

  // Function to check if return date is approaching (within 2 days)
  const isReturnDateApproaching = (endDate) => {
    if (!endDate) return { isApproaching: false, remainingTime: null }
    const today = new Date()
    const returnDate = new Date(endDate)
    const diffTime = returnDate - today
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    const diffHours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    
    return {
      isApproaching: diffDays >= 0 && diffDays <= 2,
      remainingTime: {
        days: diffDays,
        hours: diffHours
      }
    }
  }

  // Function to format date to Thai format with time
  const formatDate = (dateString) => {
    if (!dateString) return '-'
    const date = new Date(dateString)
    const datePart = date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
    const timePart = date.toLocaleTimeString('th-TH', {
      hour: '2-digit',
      minute: '2-digit'
    })
    return `${datePart} เวลา ${timePart} น.`
  }

  const handleEdit = (returnItem) => {
    setSelectedReturn(returnItem)
    setModalMode('edit')
    setIsModalOpen(true)
  }

  const handleDelete = (returnItem) => {
    setSelectedReturn(returnItem)
    setModalMode('delete')
    setIsModalOpen(true)
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedReturn(null)
  }

  const handleSave = () => {
    // TODO: Implement save functionality
    handleModalClose()
  }

  const handleDeleteConfirm = () => {
    // TODO: Implement delete functionality
    handleModalClose()
  }

  return (
    <div>
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="lg:pl-72">
        <Navigation setSidebarOpen={setSidebarOpen} />
        <main className="py-10">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="sm:flex sm:items-center">
              <div className="sm:flex-auto">
                <h1 className="text-2xl font-semibold text-gray-900">รายการรับรถคืน</h1>
                <p className="mt-2 text-sm text-gray-700">
                  รายการรถที่คืนทั้งหมด พร้อมข้อมูลผู้เช่าและสถานะการรับรถ
                </p>
              </div>
              <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                <Link
                  href="/staff-return/add"
                  className="block rounded-md bg-[#ff4500] px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-[#ff3300] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4500]"
                >
                  <PlusIcon className="h-5 w-5 inline-block mr-1" />
                  เพิ่มข้อมูลรับรถ
                </Link>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mt-4 max-w-sm">
              <div className="relative rounded-md shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                  placeholder="ค้นหาด้วยทะเบียนรถ หรือชื่อผู้เช่า"
                />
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
                            รูปรถ
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            รุ่นรถ
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            ทะเบียนรถ
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            ชื่อผู้เช่า
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            วันที่เช่า
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            กำหนดคืน
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            วันที่รับรถ
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            สถานะ
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            พนักงานรับรถ
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                            หมายเหตุ
                          </th>
                          <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                            <span className="sr-only">แก้ไข</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {returns.map((returnItem) => (
                          <tr key={returnItem.id}>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 sm:pl-6">
                              <div className="h-16 w-24 relative">
                                <Image
                                  src={returnItem.carImage}
                                  alt={returnItem.carModel}
                                  fill
                                  className="object-cover rounded-md"
                                />
                              </div>
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{returnItem.carModel}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{returnItem.licensePlate}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{returnItem.renterName}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {formatDate(returnItem.rentalStartDate)}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm">
                              <div className="flex flex-col space-y-2">
                                <div className="flex items-center">
                                  <div className="flex items-center space-x-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <span className="font-medium text-gray-900 whitespace-pre-line">
                                      {formatDate(returnItem.rentalEndDate)}
                                    </span>
                                  </div>
                                </div>
                                {(() => {
                                  const { isApproaching, remainingTime } = isReturnDateApproaching(returnItem.rentalEndDate)
                                  if (isApproaching) {
                                    const timeText = remainingTime.days > 0 
                                      ? `เหลือ ${remainingTime.days} วัน ${remainingTime.hours} ชั่วโมง`
                                      : `เหลือ ${remainingTime.hours} ชั่วโมง`
                                    
                                    // Determine badge color based on remaining time
                                    const badgeColor = remainingTime.days === 0 
                                      ? 'bg-red-50 text-red-700 ring-red-600/20' 
                                      : remainingTime.days === 1 
                                        ? 'bg-orange-50 text-orange-700 ring-orange-600/20'
                                        : 'bg-yellow-50 text-yellow-700 ring-yellow-600/20'

                                    return (
                                      <div className="flex items-center">
                                        <span className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${badgeColor}`}>
                                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                          </svg>
                                          {timeText}
                                        </span>
                                      </div>
                                    )
                                  }
                                  return null
                                })()}
                              </div>
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {returnItem.returnDate ? formatDate(returnItem.returnDate) : '-'}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm">
                              <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${returnItem.status === 'completed'
                                  ? 'bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20'
                                  : 'bg-yellow-50 text-yellow-700 ring-1 ring-inset ring-yellow-600/20'
                                }`}>
                                {returnItem.status === 'completed' ? 'เสร็จสิ้น' : 'รอดำเนินการ'}
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{returnItem.staffName}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{returnItem.notes}</td>
                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                              <button
                                onClick={() => handleEdit(returnItem)}
                                className="text-[#ff6f08] hover:text-[#e66600] mr-4"
                              >
                                <PencilIcon className="h-5 w-5 inline-block" />
                              </button>
                              <button
                                onClick={() => handleDelete(returnItem)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <TrashIcon className="h-5 w-5 inline-block" />
                              </button>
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
        </main>
      </div>

      {/* Edit/Delete Modal */}
      <Dialog open={isModalOpen} onClose={handleModalClose} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-2xl w-full rounded-lg bg-white">
            {modalMode === 'edit' ? (
              <>
                <div className="px-6 py-4 border-b border-gray-200">
                  <Dialog.Title className="text-xl font-semibold leading-6 text-gray-900">
                    แก้ไขข้อมูลรับรถ
                  </Dialog.Title>
                  <p className="mt-1 text-sm text-gray-500">
                    แก้ไขข้อมูลการรับรถคืนและตรวจสอบสภาพรถ
                  </p>
                </div>

                <div className="px-6 py-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* รูปภาพรถ */}
                    <div className="col-span-1 md:col-span-2">
                      <div className="relative h-48 w-full rounded-lg overflow-hidden bg-gray-100">
                        <Image
                          src={selectedReturn?.carImage || '/Images/car-placeholder.jpg'}
                          alt={selectedReturn?.carModel || 'Car image'}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* ข้อมูลรถ */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-medium text-gray-900 border-b pb-2">ข้อมูลรถ</h3>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">รุ่นรถ</label>
                        <input
                          type="text"
                          value={selectedReturn?.carModel || ''}
                          onChange={(e) => setSelectedReturn({ ...selectedReturn, carModel: e.target.value })}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#ff6f08] focus:ring-[#ff6f08] sm:text-sm"
                          placeholder="ระบุรุ่นรถ"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">ทะเบียนรถ</label>
                        <input
                          type="text"
                          value={selectedReturn?.licensePlate || ''}
                          onChange={(e) => setSelectedReturn({ ...selectedReturn, licensePlate: e.target.value })}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#ff6f08] focus:ring-[#ff6f08] sm:text-sm"
                          placeholder="ระบุทะเบียนรถ"
                        />
                      </div>
                    </div>

                    {/* ข้อมูลการรับรถ */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-medium text-gray-900 border-b pb-2">ข้อมูลการรับรถ</h3>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">ชื่อผู้เช่า</label>
                        <input
                          type="text"
                          value={selectedReturn?.renterName || ''}
                          onChange={(e) => setSelectedReturn({ ...selectedReturn, renterName: e.target.value })}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#ff6f08] focus:ring-[#ff6f08] sm:text-sm"
                          placeholder="ระบุชื่อผู้เช่า"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">วันที่เช่า</label>
                        <input
                          type="date"
                          value={selectedReturn?.rentalStartDate || ''}
                          onChange={(e) => setSelectedReturn({ ...selectedReturn, rentalStartDate: e.target.value })}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#ff6f08] focus:ring-[#ff6f08] sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">กำหนดคืน</label>
                        <input
                          type="date"
                          value={selectedReturn?.rentalEndDate || ''}
                          onChange={(e) => setSelectedReturn({ ...selectedReturn, rentalEndDate: e.target.value })}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#ff6f08] focus:ring-[#ff6f08] sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">วันที่รับรถ</label>
                        <input
                          type="date"
                          value={selectedReturn?.returnDate || ''}
                          onChange={(e) => setSelectedReturn({ ...selectedReturn, returnDate: e.target.value })}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#ff6f08] focus:ring-[#ff6f08] sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">พนักงานรับรถ</label>
                        <input
                          type="text"
                          value={selectedReturn?.staffName || ''}
                          onChange={(e) => setSelectedReturn({ ...selectedReturn, staffName: e.target.value })}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#ff6f08] focus:ring-[#ff6f08] sm:text-sm"
                          placeholder="ระบุชื่อพนักงาน"
                        />
                      </div>
                    </div>

                    {/* สถานะและหมายเหตุ */}
                    <div className="col-span-1 md:col-span-2 space-y-4">
                      <h3 className="text-sm font-medium text-gray-900 border-b pb-2">สถานะและหมายเหตุ</h3>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">สถานะ</label>
                        <select
                          value={selectedReturn?.status || ''}
                          onChange={(e) => setSelectedReturn({ ...selectedReturn, status: e.target.value })}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#ff6f08] focus:ring-[#ff6f08] sm:text-sm"
                        >
                          <option value="completed">เสร็จสิ้น</option>
                          <option value="pending">รอดำเนินการ</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">หมายเหตุ</label>
                        <textarea
                          value={selectedReturn?.notes || ''}
                          onChange={(e) => setSelectedReturn({ ...selectedReturn, notes: e.target.value })}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#ff6f08] focus:ring-[#ff6f08] sm:text-sm"
                          rows={3}
                          placeholder="ระบุหมายเหตุเพิ่มเติม เช่น สภาพรถ ความเสียหาย หรือข้อควรระวัง"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
                  <button
                    type="button"
                    className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                    onClick={handleModalClose}
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="button"
                    className="rounded-md bg-[#ff6f08] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#e66600] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6f08]"
                    onClick={handleSave}
                  >
                    บันทึกการเปลี่ยนแปลง
                  </button>
                </div>
              </>
            ) : (
              <>
                <Dialog.Title className="text-lg font-medium leading-6 text-gray-900 mb-4">
                  ยืนยันการลบ
                </Dialog.Title>
                <div className="mt-2">
                  <p className="text-sm text-gray-500">
                    คุณต้องการลบข้อมูลการรับรถคืนของรถทะเบียน {selectedReturn?.licensePlate} ใช่หรือไม่?
                  </p>
                </div>
                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                    onClick={handleModalClose}
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="button"
                    className="rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                    onClick={handleDeleteConfirm}
                  >
                    ลบ
                  </button>
                </div>
              </>
            )}
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  )
} 