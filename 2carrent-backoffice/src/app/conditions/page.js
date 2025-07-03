'use client'
import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';
import {
  serviceGetConditionIncluded,
  serviceGetConditionNotIncluded,
  serviceCreateConditionIncluded,
  serviceCreateConditionNotIncluded,
  serviceUpdateCondition,
  serviceDeleteCondition,
} from '@/services/conditions';


export default function RentalConditionsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [included, setIncluded] = useState([]);
  const [excluded, setExcluded] = useState([]);
  const [newIncluded, setNewIncluded] = useState('');
  const [newExcluded, setNewExcluded] = useState('');
  const [editIncludedId, setEditIncludedId] = useState(null);
  const [editIncludedText, setEditIncludedText] = useState('');
  const [editExcludedId, setEditExcludedId] = useState(null);
  const [editExcludedText, setEditExcludedText] = useState('');
  const [loading, setLoading] = useState(true);

  // --- load data ---
  useEffect(() => {
    setLoading(true);
    Promise.all([
      serviceGetConditionIncluded(),
      serviceGetConditionNotIncluded()
    ])
      .then(([inc, exc]) => {
        setIncluded(inc.data.data);
        setExcluded(exc.data.data);
      })
      .catch((err) => {
        alert('โหลดข้อมูลไม่สำเร็จ: ' + err?.message);
        console.log('Load error:', err);
      })
      .finally(() => setLoading(false));
  }, []);

  // --- Add ---
  const handleAddIncluded = async () => {
    if (newIncluded.trim()) {
      try {
        await serviceCreateConditionIncluded(newIncluded.trim());
        const res = await serviceGetConditionIncluded();
        setIncluded(res.data.data);
        setNewIncluded('');
      } catch {
        alert('เกิดข้อผิดพลาดในการเพิ่ม');
      }
    }
  };
  const handleAddExcluded = async () => {
    if (newExcluded.trim()) {
      try {
        await serviceCreateConditionNotIncluded(newExcluded.trim());
        const res = await serviceGetConditionNotIncluded();
        setExcluded(res.data.data);
        setNewExcluded('');
      } catch {
        alert('เกิดข้อผิดพลาดในการเพิ่ม');
      }
    }
  };

  // --- Edit ---
  const handleEditIncluded = (item) => {
    setEditIncludedId(item.id);
    setEditIncludedText(item.item);
  };
  const handleSaveEditIncluded = async () => {
    try {
      await serviceUpdateCondition(editIncludedId, editIncludedText);
      const res = await serviceGetConditionIncluded();
      setIncluded(res.data.data);
      setEditIncludedId(null);
      setEditIncludedText('');
    } catch {
      alert('เกิดข้อผิดพลาดในการแก้ไข');
    }
  };
  const handleEditExcluded = (item) => {
    setEditExcludedId(item.id);
    setEditExcludedText(item.item);
  };
  const handleSaveEditExcluded = async () => {
    try {
      await serviceUpdateCondition(editExcludedId, editExcludedText);
      const res = await serviceGetConditionNotIncluded();
      setExcluded(res.data.data);
      setEditExcludedId(null);
      setEditExcludedText('');
    } catch {
      alert('เกิดข้อผิดพลาดในการแก้ไข');
    }
  };
  // --- Remove ---
  const handleRemoveIncluded = async (id) => {
    try {
      await serviceDeleteCondition(id);
      const res = await serviceGetConditionIncluded();
      setIncluded(res.data.data);
    } catch {
      alert('เกิดข้อผิดพลาดในการลบ');
    }
  };
  const handleRemoveExcluded = async (id) => {
    try {
      await serviceDeleteCondition(id);
      const res = await serviceGetConditionNotIncluded();
      setExcluded(res.data.data);
    } catch {
      alert('เกิดข้อผิดพลาดในการลบ');
    }
  };

  // --- Render ---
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
              {loading ? (
                <div className="text-center py-10 text-gray-400">กำลังโหลดข้อมูล...</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* รวมในราคาเช่า */}
                  <div className="bg-green-50 rounded-xl p-6 shadow">
                    <h2 className="text-lg font-bold text-green-700 mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      รวมในราคาเช่า
                    </h2>
                    <ul className="mb-4 space-y-2">
                      {included.map(item => (
                        <li key={item.id} className="flex items-center justify-between group">
                          <span className="flex items-center gap-2 flex-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span>
                            {editIncludedId === item.id ? (
                              <input
                                type="text"
                                className="border rounded px-1 py-0.5 text-sm flex-1"
                                value={editIncludedText}
                                autoFocus
                                onChange={e => setEditIncludedText(e.target.value)}
                                onKeyDown={e => {
                                  if (e.key === 'Enter') handleSaveEditIncluded();
                                }}
                              />
                            ) : (
                              <span>
                                {item.item}
                              </span>
                            )}
                          </span>
                          <span className="flex gap-2">
                            {editIncludedId === item.id ? (
                              <>
                                <button
                                  onClick={handleSaveEditIncluded}
                                  className="ml-2 text-xs text-white bg-blue-500 hover:bg-blue-600 px-2 py-1 rounded"
                                >
                                  บันทึก
                                </button>
                                <button
                                  onClick={() => setEditIncludedId(null)}
                                  className="text-xs text-gray-400 hover:text-gray-700"
                                >
                                  ยกเลิก
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => handleEditIncluded(item)}
                                  className="text-xs text-gray-400 hover:text-blue-500 transition"
                                >
                                  แก้ไข
                                </button>
                                <button
                                  onClick={() => handleRemoveIncluded(item.id)}
                                  className="text-xs text-gray-400 hover:text-red-500 transition"
                                >
                                  ลบ
                                </button>
                              </>
                            )}
                          </span>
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
                      {excluded.map(item => (
                        <li key={item.id} className="flex items-center justify-between group">
                          <span className="flex items-center gap-2 flex-1">
                            <span className="w-2 h-2 bg-red-500 rounded-full inline-block"></span>
                            {editExcludedId === item.id ? (
                              <input
                                type="text"
                                className="border rounded px-1 py-0.5 text-sm flex-1"
                                value={editExcludedText}
                                autoFocus
                                onChange={e => setEditExcludedText(e.target.value)}
                                onKeyDown={e => {
                                  if (e.key === 'Enter') handleSaveEditExcluded();
                                }}
                              />
                            ) : (
                              <span>
                                {item.item}
                              </span>
                            )}
                          </span>
                          <span className="flex gap-2">
                            {editExcludedId === item.id ? (
                              <>
                                <button
                                  onClick={handleSaveEditExcluded}
                                  className="text-xs text-white bg-blue-500 hover:bg-blue-600 px-2 py-1 rounded"
                                >
                                  บันทึก
                                </button>
                                <button
                                  onClick={() => setEditExcludedId(null)}
                                  className="text-xs text-gray-400 hover:text-gray-700"
                                >
                                  ยกเลิก
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => handleEditExcluded(item)}
                                  className="text-xs text-gray-400 hover:text-blue-500 transition"
                                >
                                  แก้ไข
                                </button>
                                <button
                                  onClick={() => handleRemoveExcluded(item.id)}
                                  className="text-xs text-gray-400 hover:text-red-500 transition"
                                >
                                  ลบ
                                </button>
                              </>
                            )}
                          </span>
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
              )}
              
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
