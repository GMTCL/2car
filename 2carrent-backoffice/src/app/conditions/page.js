'use client'
import { useState } from 'react';
import { Navigation } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';

const defaultIncluded = [
  'ประกันภัยชั้น 1 เต็มวงเงิน',
  'บริการช่วยเหลือฉุกเฉิน 24 ชม.',
  'ไม่จำกัดระยะทาง',
  'ผู้ขับรถมืออาชีพ (เสริม)',
  'เติมน้ำมันฟรี (เสริม)',
  'ทำความสะอาดรถฟรี',
  'ส่งรถถึงที่ (พื้นที่กรุงเทพฯ)',
  'รถสำรอง (กรณีรถเสีย)'
];
const defaultExcluded = [
  'ค่าน้ำมันเชื้อเพลิง',
  'ค่าทางด่วน/ผ่านทาง',
  'ค่าที่จอดรถในสถานที่ต่างๆ',
  'ค่าใช้จ่ายส่วนตัว',
  'ค่าปรับในกรณีผิดกฎจราจร'
];

export default function RentalConditionsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [included, setIncluded] = useState(defaultIncluded);
  const [excluded, setExcluded] = useState(defaultExcluded);
  const [newIncluded, setNewIncluded] = useState('');
  const [newExcluded, setNewExcluded] = useState('');

  const handleAddIncluded = () => {
    if (newIncluded.trim()) {
      setIncluded([...included, newIncluded.trim()]);
      setNewIncluded('');
    }
  };
  const handleAddExcluded = () => {
    if (newExcluded.trim()) {
      setExcluded([...excluded, newExcluded.trim()]);
      setNewExcluded('');
    }
  };
  const handleRemoveIncluded = (idx) => {
    setIncluded(included.filter((_, i) => i !== idx));
  };
  const handleRemoveExcluded = (idx) => {
    setExcluded(excluded.filter((_, i) => i !== idx));
  };
  const handleSave = () => {
    // TODO: เชื่อมต่อ API สำหรับบันทึกข้อมูลจริง
    alert('บันทึกเงื่อนไขการเช่าสำเร็จ!');
  };

  return (
    <div>
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="lg:pl-72">
        <Navigation setSidebarOpen={setSidebarOpen} />
        <main className="py-10">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <svg className="w-7 h-7 text-blue-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" /></svg>
                เงื่อนไขการเช่า
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* รวมในราคาเช่า */}
                <div className="bg-green-50 rounded-xl p-6 shadow">
                  <h2 className="text-lg font-bold text-green-700 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    รวมในราคาเช่า
                  </h2>
                  <ul className="mb-4 space-y-2">
                    {included.map((item, idx) => (
                      <li key={idx} className="flex items-center justify-between group">
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span>
                          <span>{item}</span>
                        </span>
                        <button onClick={() => handleRemoveIncluded(idx)} className="text-xs text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition">ลบ</button>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="border rounded px-2 py-1 text-sm flex-1"
                      placeholder="เพิ่มเงื่อนไข..."
                      value={newIncluded}
                      onChange={e => setNewIncluded(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleAddIncluded()}
                    />
                    <button onClick={handleAddIncluded} className="bg-green-600 text-white px-3 py-1 rounded text-sm">เพิ่ม</button>
                  </div>
                </div>
                {/* ไม่รวมในราคาเช่า */}
                <div className="bg-red-50 rounded-xl p-6 shadow">
                  <h2 className="text-lg font-bold text-red-700 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                    ไม่รวมในราคาเช่า
                  </h2>
                  <ul className="mb-4 space-y-2">
                    {excluded.map((item, idx) => (
                      <li key={idx} className="flex items-center justify-between group">
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-red-500 rounded-full inline-block"></span>
                          <span>{item}</span>
                        </span>
                        <button onClick={() => handleRemoveExcluded(idx)} className="text-xs text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition">ลบ</button>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="border rounded px-2 py-1 text-sm flex-1"
                      placeholder="เพิ่มเงื่อนไข..."
                      value={newExcluded}
                      onChange={e => setNewExcluded(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleAddExcluded()}
                    />
                    <button onClick={handleAddExcluded} className="bg-red-600 text-white px-3 py-1 rounded text-sm">เพิ่ม</button>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-end">
                <button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-semibold shadow">บันทึก</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
} 