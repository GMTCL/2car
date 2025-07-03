'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeftIcon, PhotoIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'

export default function AddCarReturn() {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [formData, setFormData] = useState({
    carId: '',
    licensePlate: '',
    renterName: '',
    renterPhone: '',
    returnDate: '',
    returnTime: '',
    carCondition: 'good',
    damageNotes: '',
    mileage: '',
    fuelLevel: 'full',
    staffNotes: '',
    images: []
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    // TODO: Implement API call to save the data
    console.log('Form submitted:', formData)
    router.push('/staff-return/list')
  }

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    // TODO: Implement image upload logic
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...files]
    }))
  }

  return (
    <div>
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="lg:pl-72">
        <Navigation
          setSidebarOpen={setSidebarOpen}
          backButton={
            <Link
              href="/staff-return/list"
              className="inline-flex items-center text-sm font-medium text-[#ff6f08] hover:text-[#e66600]"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-1" />
              กลับไปหน้ารายการ
            </Link>
          }
        />
        <main className="py-10">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900">เพิ่มข้อมูลรับรถคืน</h2>
                    <p className="mt-1 text-sm text-gray-500">
                      กรอกข้อมูลการรับรถคืนและสภาพรถ
                    </p>
                  </div>

                  {/* ข้อมูลรถ */}
                  <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl p-6">
                    <h3 className="text-base font-semibold leading-7 text-gray-900 mb-4">ข้อมูลรถ</h3>
                    <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="carId" className="block text-sm font-medium leading-6 text-gray-900">
                          เลือกรถ
                        </label>
                        <select
                          id="carId"
                          name="carId"
                          value={formData.carId}
                          onChange={(e) => setFormData(prev => ({ ...prev, carId: e.target.value }))}
                          className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                          required
                        >
                          <option value="">เลือกรถ</option>
                          <option value="1">Toyota Camry - กข-1234</option>
                          <option value="2">Honda Civic - ขค-5678</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="licensePlate" className="block text-sm font-medium leading-6 text-gray-900">
                          ทะเบียนรถ
                        </label>
                        <input
                          type="text"
                          id="licensePlate"
                          value={formData.licensePlate}
                          onChange={(e) => setFormData(prev => ({ ...prev, licensePlate: e.target.value }))}
                          className="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* ข้อมูลผู้เช่า */}
                  <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl p-6">
                    <h3 className="text-base font-semibold leading-7 text-gray-900 mb-4">ข้อมูลผู้เช่า</h3>
                    <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="renterName" className="block text-sm font-medium leading-6 text-gray-900">
                          ชื่อ-นามสกุล
                        </label>
                        <input
                          type="text"
                          id="renterName"
                          value={formData.renterName}
                          onChange={(e) => setFormData(prev => ({ ...prev, renterName: e.target.value }))}
                          className="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="renterPhone" className="block text-sm font-medium leading-6 text-gray-900">
                          เบอร์โทรศัพท์
                        </label>
                        <input
                          type="tel"
                          id="renterPhone"
                          value={formData.renterPhone}
                          onChange={(e) => setFormData(prev => ({ ...prev, renterPhone: e.target.value }))}
                          className="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* ข้อมูลการรับรถ */}
                  <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl p-6">
                    <h3 className="text-base font-semibold leading-7 text-gray-900 mb-4">ข้อมูลการรับรถ</h3>
                    <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="returnDate" className="block text-sm font-medium leading-6 text-gray-900">
                          วันที่รับรถ
                        </label>
                        <input
                          type="date"
                          id="returnDate"
                          value={formData.returnDate}
                          onChange={(e) => setFormData(prev => ({ ...prev, returnDate: e.target.value }))}
                          className="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="returnTime" className="block text-sm font-medium leading-6 text-gray-900">
                          เวลาที่รับรถ
                        </label>
                        <input
                          type="time"
                          id="returnTime"
                          value={formData.returnTime}
                          onChange={(e) => setFormData(prev => ({ ...prev, returnTime: e.target.value }))}
                          className="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="mileage" className="block text-sm font-medium leading-6 text-gray-900">
                          ระยะทาง (กิโลเมตร)
                        </label>
                        <input
                          type="number"
                          id="mileage"
                          value={formData.mileage}
                          onChange={(e) => setFormData(prev => ({ ...prev, mileage: e.target.value }))}
                          className="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="fuelLevel" className="block text-sm font-medium leading-6 text-gray-900">
                          ระดับน้ำมัน
                        </label>
                        <select
                          id="fuelLevel"
                          value={formData.fuelLevel}
                          onChange={(e) => setFormData(prev => ({ ...prev, fuelLevel: e.target.value }))}
                          className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                          required
                        >
                          <option value="full">เต็ม</option>
                          <option value="3/4">3/4</option>
                          <option value="1/2">1/2</option>
                          <option value="1/4">1/4</option>
                          <option value="empty">ว่างเปล่า</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* สภาพรถ */}
                  <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl p-6">
                    <h3 className="text-base font-semibold leading-7 text-gray-900 mb-4">สภาพรถ</h3>
                    <div className="grid grid-cols-1 gap-x-6 gap-y-4">
                      <div>
                        <label htmlFor="carCondition" className="block text-sm font-medium leading-6 text-gray-900">
                          สภาพโดยรวม
                        </label>
                        <select
                          id="carCondition"
                          value={formData.carCondition}
                          onChange={(e) => setFormData(prev => ({ ...prev, carCondition: e.target.value }))}
                          className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                          required
                        >
                          <option value="good">ดี</option>
                          <option value="fair">พอใช้</option>
                          <option value="poor">ต้องซ่อม</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="damageNotes" className="block text-sm font-medium leading-6 text-gray-900">
                          รายละเอียดความเสียหาย (ถ้ามี)
                        </label>
                        <p className="mt-1 text-sm text-gray-500">
                          กรุณาระบุรายละเอียดความเสียหาย เช่น รอยขีดข่วน ตำแหน่งที่เกิดความเสียหาย ขนาดของรอย และความรุนแรงของความเสียหาย
                        </p>
                        <textarea
                          id="damageNotes"
                          rows={3}
                          value={formData.damageNotes}
                          onChange={(e) => setFormData(prev => ({ ...prev, damageNotes: e.target.value }))}
                          className="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium leading-6 text-gray-900">
                          รูปภาพรถ
                        </label>
                        <p className="mt-1 text-sm text-gray-500">
                          กรุณาถ่ายภาพรถหากเกิดความเสียหาย รอยขีดข่วน หรือความเสียหายอื่นๆ
                        </p>
                        <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                          <div className="text-center">
                            <PhotoIcon className="mx-auto h-12 w-12 text-gray-300" aria-hidden="true" />
                            <div className="mt-4 flex text-sm leading-6 text-gray-600">
                              <label
                                htmlFor="file-upload"
                                className="relative cursor-pointer rounded-md bg-white font-semibold text-[#ff6f08] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#ff6f08] hover:text-[#e66600]"
                              >
                                <span>อัพโหลดรูปภาพ</span>
                                <input
                                  id="file-upload"
                                  name="file-upload"
                                  type="file"
                                  className="sr-only"
                                  multiple
                                  accept="image/*"
                                  onChange={handleImageUpload}
                                />
                              </label>
                              <p className="pl-1">หรือลากและวาง</p>
                            </div>
                            <p className="text-xs leading-5 text-gray-600">PNG, JPG, GIF ขนาดไม่เกิน 10MB</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="staffNotes" className="block text-sm font-medium leading-6 text-gray-900">
                          หมายเหตุเพิ่มเติม
                        </label>
                        <textarea
                          id="staffNotes"
                          rows={3}
                          value={formData.staffNotes}
                          onChange={(e) => setFormData(prev => ({ ...prev, staffNotes: e.target.value }))}
                          className="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#ff6f08] sm:text-sm sm:leading-6"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-x-6">
                  <Link
                    href="/staff-return/list"
                    className="text-sm font-semibold leading-6 text-gray-900"
                  >
                    ยกเลิก
                  </Link>
                  <button
                    type="submit"
                    className="rounded-md bg-[#ff6f08] px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#e66600] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6f08]"
                  >
                    บันทึกข้อมูล
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
} 