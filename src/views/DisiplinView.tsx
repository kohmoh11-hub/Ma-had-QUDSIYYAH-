import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DisiplinLog } from '../types';
import { ShieldAlert, Plus, AlertTriangle, CheckCircle2, X, Trash2, FileText } from 'lucide-react';

export const DisiplinView: React.FC = () => {
  const { disiplinList, addDisiplin, deleteDisiplin, santriList, activeRole } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    santriId: santriList[0]?.id || '',
    kategori: 'Pelanggaran Ringan' as DisiplinLog['kategori'],
    deskripsi: '',
    poin: -5,
    bentukPembinaan: 'Teguran lisan dan nasehat musyrif',
    pencatat: 'Ustadz Ahmad Fauzi'
  });

  const canManage = activeRole === 'Super Admin' || activeRole === 'Musyrif';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const santri = santriList.find(s => s.id === formData.santriId);
    if (!santri) return;

    addDisiplin({
      santriId: santri.id,
      namaSantri: santri.namaLengkap,
      nis: santri.nis,
      kategori: formData.kategori,
      deskripsi: formData.deskripsi,
      poin: Number(formData.poin),
      bentukPembinaan: formData.bentukPembinaan,
      tanggal: new Date().toISOString().split('T')[0],
      pencatat: formData.pencatat
    });

    setIsModalOpen(false);
    setFormData({
      santriId: santriList[0]?.id || '',
      kategori: 'Pelanggaran Ringan',
      deskripsi: '',
      poin: -5,
      bentukPembinaan: 'Teguran lisan dan nasehat musyrif',
      pencatat: 'Ustadz Ahmad Fauzi'
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Modul Kedisiplinan & Poin Ta'zir Santri</h2>
          <p className="text-xs text-slate-500 mt-0.5">Pencatatan pelanggaran, prestasi, akumulasi poin kedisiplinan, dan bentuk pembinaan.</p>
        </div>

        {canManage && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center space-x-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-emerald-700/20 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Catat Pelanggaran / Prestasi</span>
          </button>
        )}
      </div>

      {/* Santri Poin Summary Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center">
          <ShieldAlert className="w-4 h-4 text-emerald-700 mr-2" />
          <span>Akumulasi Poin Disiplin per Santri</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
              <tr>
                <th className="py-3 px-4">Santri</th>
                <th className="py-3 px-4">Kamar</th>
                <th className="py-3 px-4">Kelas</th>
                <th className="py-3 px-4 text-center">Total Poin Disiplin</th>
                <th className="py-3 px-4">Status Kedisiplinan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {santriList.map(santri => {
                const needsWarning = santri.poinDisiplin < 90;

                return (
                  <tr key={santri.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {santri.namaLengkap}
                      <span className="block font-mono text-[10px] text-slate-400">NIS: {santri.nis}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{santri.namaKamar}</td>
                    <td className="py-3 px-4 text-slate-600">{santri.kelasFormal}</td>
                    <td className="py-3 px-4 text-center font-black text-sm">
                      <span className={santri.poinDisiplin < 90 ? 'text-rose-600' : 'text-emerald-700'}>
                        {santri.poinDisiplin} / 100
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {needsWarning ? (
                        <span className="px-2.5 py-1 bg-rose-50 text-rose-700 font-bold rounded-lg text-[10px] border border-rose-200 flex items-center space-x-1 w-fit">
                          <AlertTriangle className="w-3 h-3 text-rose-600" />
                          <span>Perlu Panggilan Wali</span>
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 font-bold rounded-lg text-[10px] border border-emerald-200 flex items-center space-x-1 w-fit">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Sangat Baik</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log History */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center">
          <FileText className="w-4 h-4 text-emerald-700 mr-2" />
          <span>Riwayat Catatan Pelanggaran & Prestasi</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
              <tr>
                <th className="py-3 px-4">Tanggal</th>
                <th className="py-3 px-4">Santri</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4">Deskripsi Kejadian</th>
                <th className="py-3 px-4 text-center">Poin</th>
                <th className="py-3 px-4">Bentuk Pembinaan / Ta'zir</th>
                {canManage && <th className="py-3 px-4 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {disiplinList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    Belum ada catatan pelanggaran atau prestasi.
                  </td>
                </tr>
              ) : (
                disiplinList.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4 text-slate-600">{item.tanggal}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{item.namaSantri}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                        item.kategori.includes('Prestasi') ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' :
                        item.kategori.includes('Berat') ? 'bg-rose-100 text-rose-800 border border-rose-300' :
                        'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}>
                        {item.kategori}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-800 font-medium">{item.deskripsi}</td>
                    <td className="py-3 px-4 text-center font-bold">
                      <span className={item.poin > 0 ? 'text-emerald-700' : 'text-rose-600'}>
                        {item.poin > 0 ? `+${item.poin}` : item.poin}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{item.bentukPembinaan}</td>
                    {canManage && (
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => {
                            if (confirm('Hapus catatan kedisiplinan ini?')) deleteDisiplin(item.id);
                          }}
                          className="p-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-500 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4" />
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

      {/* Modal Catat Pelanggaran / Prestasi */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-base font-bold text-slate-900">Catat Kedisiplinan / Ta'zir</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pilih Santri</label>
                <select
                  value={formData.santriId}
                  onChange={(e) => setFormData({ ...formData, santriId: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700"
                >
                  {santriList.map(s => (
                    <option key={s.id} value={s.id}>{s.namaLengkap} ({s.namaKamar})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
                  <select
                    value={formData.kategori}
                    onChange={(e) => {
                      const kat = e.target.value as any;
                      let defaultPoin = -5;
                      if (kat === 'Pelanggaran Sedang') defaultPoin = -15;
                      if (kat === 'Pelanggaran Berat') defaultPoin = -50;
                      if (kat === 'Poin Prestasi/Kebaikan') defaultPoin = 10;
                      setFormData({ ...formData, kategori: kat, poin: defaultPoin });
                    }}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  >
                    <option value="Pelanggaran Ringan">Pelanggaran Ringan</option>
                    <option value="Pelanggaran Sedang">Pelanggaran Sedang</option>
                    <option value="Pelanggaran Berat">Pelanggaran Berat</option>
                    <option value="Poin Prestasi/Kebaikan">Poin Prestasi / Kebaikan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Poin (Minus / Plus)</label>
                  <input
                    type="number"
                    required
                    value={formData.poin}
                    onChange={(e) => setFormData({ ...formData, poin: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                    placeholder="-5 atau +10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Deskripsi Kejadian</label>
                <textarea
                  rows={2}
                  required
                  value={formData.deskripsi}
                  onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  placeholder="Contoh: Terlambat hadir dalam kajian malam di masjid"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Bentuk Pembinaan / Ta'zir</label>
                <input
                  type="text"
                  required
                  value={formData.bentukPembinaan}
                  onChange={(e) => setFormData({ ...formData, bentukPembinaan: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  placeholder="Contoh: Menghafal 10 kosakata bahasa Arab"
                />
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
                  Simpan Catatan Disiplin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
