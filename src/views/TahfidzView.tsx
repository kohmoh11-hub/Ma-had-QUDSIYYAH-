import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Award, BookOpen, Plus, Search, CheckCircle2, AlertTriangle, X } from 'lucide-react';

export const TahfidzView: React.FC = () => {
  const { tahfidzList, kitabList, santriList, addTahfidz, deleteTahfidz, updateKitabProgress, activeRole } = useApp();

  const [activeTab, setActiveTab] = useState<'Tahfidz' | 'KitabKuning'>('Tahfidz');
  const [filterSantri, setFilterSantri] = useState('Semua');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form Tahfidz
  const [formData, setFormData] = useState({
    santriId: santriList[0]?.id || '',
    jenis: 'Ziyadah (Hafalan Baru)' as 'Ziyadah (Hafalan Baru)' | 'Murajaah (Mengulang)',
    suratAyat: 'QS. Al-Baqarah: 1-10',
    juz: 1,
    predikat: 'Lancar' as 'Lancar' | 'Kurang Lancar' | 'Ulang',
    ustadz: 'Ustadz M. Ridwan, Lc.',
    catatan: 'Bacaan tartil dan tajwid sudah baik.'
  });

  const canEdit = activeRole === 'Super Admin' || activeRole === 'Ustadz/Pengajar' || activeRole === 'Musyrif';

  const handleSubmitTahfidz = (e: React.FormEvent) => {
    e.preventDefault();
    const santri = santriList.find(s => s.id === formData.santriId);
    if (!santri) return;

    addTahfidz({
      santriId: santri.id,
      namaSantri: santri.namaLengkap,
      jenis: formData.jenis,
      suratAyat: formData.suratAyat,
      juz: Number(formData.juz),
      predikat: formData.predikat,
      tanggal: new Date().toISOString().split('T')[0],
      ustadz: formData.ustadz,
      catatan: formData.catatan
    });

    setIsModalOpen(false);
  };

  const filteredTahfidz = tahfidzList.filter(t => {
    if (filterSantri === 'Semua') return true;
    return t.santriId === filterSantri;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Modul Tahfidz Al-Qur'an & Kajian Kitab Kuning</h2>
          <p className="text-xs text-slate-500 mt-0.5">Monitoring setoran hafalan harian dan progres khataman kitab kuning santri.</p>
        </div>

        {canEdit && activeTab === 'Tahfidz' && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center space-x-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-emerald-700/20 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Input Setoran Hafalan</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-200/80 p-1 rounded-2xl max-w-md">
        <button
          onClick={() => setActiveTab('Tahfidz')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
            activeTab === 'Tahfidz' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Award className="w-4 h-4 text-emerald-700" />
          <span>Log Setoran Tahfidz</span>
        </button>
        <button
          onClick={() => setActiveTab('KitabKuning')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
            activeTab === 'KitabKuning' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4 text-emerald-700" />
          <span>Progres Khataman Kitab</span>
        </button>
      </div>

      {/* Tahfidz Section */}
      {activeTab === 'Tahfidz' && (
        <div className="space-y-4">
          
          {/* Filter */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-3">
            <span className="text-xs font-bold text-slate-700">Filter Santri:</span>
            <select
              value={filterSantri}
              onChange={(e) => setFilterSantri(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-hidden"
            >
              <option value="Semua">Semua Santri ({tahfidzList.length} Log)</option>
              {santriList.map(s => (
                <option key={s.id} value={s.id}>{s.namaLengkap}</option>
              ))}
            </select>
          </div>

          {/* Tahfidz Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
                  <tr>
                    <th className="py-3.5 px-4">Santri</th>
                    <th className="py-3.5 px-4">Jenis Setoran</th>
                    <th className="py-3.5 px-4">Surat / Ayat</th>
                    <th className="py-3.5 px-4">Juz</th>
                    <th className="py-3.5 px-4">Kelancaran</th>
                    <th className="py-3.5 px-4">Tanggal & Ustadz</th>
                    <th className="py-3.5 px-4">Catatan</th>
                    {canEdit && <th className="py-3.5 px-4 text-right">Aksi</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredTahfidz.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-slate-500">
                        Belum ada log setoran tahfidz.
                      </td>
                    </tr>
                  ) : (
                    filteredTahfidz.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition">
                        <td className="py-3 px-4 font-bold text-slate-900">{item.namaSantri}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                            item.jenis.includes('Ziyadah') ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-blue-50 text-blue-800 border border-blue-200'
                          }`}>
                            {item.jenis}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-800">{item.suratAyat}</td>
                        <td className="py-3 px-4 font-bold text-slate-700">Juz {item.juz}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            item.predikat === 'Lancar' ? 'bg-emerald-100 text-emerald-800' :
                            item.predikat === 'Kurang Lancar' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                          }`}>
                            {item.predikat}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-500">
                          {item.tanggal} <span className="block text-[10px] text-slate-400">Ustadz: {item.ustadz}</span>
                        </td>
                        <td className="py-3 px-4 text-slate-600 italic">{item.catatan}</td>
                        {canEdit && (
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => {
                                if (confirm('Hapus log setoran ini?')) deleteTahfidz(item.id);
                              }}
                              className="p-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-500 rounded-lg transition"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </td>
                        )}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Kitab Kuning Khataman Tab */}
      {activeTab === 'KitabKuning' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {kitabList.map(kitab => {
            const progress = Math.round((kitab.halamanSelesai / kitab.totalHalaman) * 100);

            return (
              <div key={kitab.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-800 px-2.5 py-1 rounded-lg border border-amber-200">
                      {kitab.kategori}
                    </span>
                    <span className={`text-xs font-bold ${kitab.status === 'Selesai Khatam' ? 'text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md' : 'text-slate-600'}`}>
                      {kitab.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 mb-1">{kitab.namaKitab}</h3>
                  <p className="text-xs text-slate-500 mb-4">Target Kelas: <strong>{kitab.kelasTarget}</strong> • Pengampu: {kitab.pengampu}</p>

                  {/* Progress bar */}
                  <div className="space-y-1 mb-4">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>Progres Kajian</span>
                      <span>{kitab.halamanSelesai} / {kitab.totalHalaman} Halaman ({progress}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className={`h-2.5 rounded-full ${progress === 100 ? 'bg-emerald-600' : 'bg-amber-600'}`}
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {canEdit && (
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500">Update Halaman Selesai:</span>
                    <button
                      onClick={() => {
                        const h = prompt(`Masukkan jumlah halaman selesai (maksimal ${kitab.totalHalaman}):`, String(kitab.halamanSelesai));
                        if (h !== null && !isNaN(Number(h))) {
                          updateKitabProgress(kitab.id, Math.min(kitab.totalHalaman, Number(h)));
                        }
                      }}
                      className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold transition"
                    >
                      Update Progres
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Input Setoran Tahfidz */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-base font-bold text-slate-900">Input Setoran Hafalan Baru</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitTahfidz} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pilih Santri</label>
                <select
                  value={formData.santriId}
                  onChange={(e) => setFormData({ ...formData, santriId: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700"
                >
                  {santriList.map(s => (
                    <option key={s.id} value={s.id}>{s.namaLengkap} ({s.nis})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Jenis Setoran</label>
                  <select
                    value={formData.jenis}
                    onChange={(e) => setFormData({ ...formData, jenis: e.target.value as any })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  >
                    <option value="Ziyadah (Hafalan Baru)">Ziyadah (Hafalan Baru)</option>
                    <option value="Murajaah (Mengulang)">Murajaah (Mengulang)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Juz (1-30)</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    required
                    value={formData.juz}
                    onChange={(e) => setFormData({ ...formData, juz: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Surat & Ayat</label>
                <input
                  type="text"
                  required
                  value={formData.suratAyat}
                  onChange={(e) => setFormData({ ...formData, suratAyat: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  placeholder="Contoh: QS. Al-Baqarah: 1-20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Predikat Kelancaran</label>
                  <select
                    value={formData.predikat}
                    onChange={(e) => setFormData({ ...formData, predikat: e.target.value as any })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  >
                    <option value="Lancar">Lancar</option>
                    <option value="Kurang Lancar">Kurang Lancar</option>
                    <option value="Ulang">Ulang</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Ustadz Penguji</label>
                  <input
                    type="text"
                    required
                    value={formData.ustadz}
                    onChange={(e) => setFormData({ ...formData, ustadz: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Ustadz</label>
                <textarea
                  rows={2}
                  value={formData.catatan}
                  onChange={(e) => setFormData({ ...formData, catatan: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                ></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 shadow-md"
                >
                  Simpan Setoran
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
