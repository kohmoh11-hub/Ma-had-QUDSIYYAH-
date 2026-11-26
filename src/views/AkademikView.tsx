import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { NilaiSantri } from '../types';
import { BookOpen, Award, Plus, Printer, Search, X, CheckCircle2, FileText, User } from 'lucide-react';

export const AkademikView: React.FC = () => {
  const { nilaiList, santriList, addNilai, deleteNilai, activeRole, tahunAjaran } = useApp();
  
  const [activeTab, setActiveTab] = useState<'Diniyah' | 'Formal'>('Diniyah');
  const [selectedSantriIdForRapor, setSelectedSantriIdForRapor] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalInputOpen, setIsModalInputOpen] = useState(false);

  // Form input nilai state
  const [formData, setFormData] = useState({
    santriId: santriList[0]?.id || '',
    mataPelajaran: 'Ilmu Fiqih (Safinah)',
    kurikulum: 'Diniyah' as 'Diniyah' | 'Formal',
    nilaiTugas: 85,
    nilaiUts: 85,
    nilaiUas: 90,
    catatan: 'Aktif dan tekun dalam mengikuti KBM.'
  });

  const mapelDiniyahOptions = [
    'Ilmu Fiqih (Safinah)',
    'Nahwu & Sharaf (Jurumiyah)',
    'Akhlaq lil Banin',
    'Tauhid (Aqidatul Awam)',
    'Hadits Arba\'in'
  ];

  const mapelFormalOptions = [
    'Matematika',
    'Bahasa Arab',
    'Bahasa Inggris',
    'Ilmu Pengetahuan Alam (IPA)',
    'Pendidikan Agama Islam'
  ];

  const handleKurikulumTabChange = (kur: 'Diniyah' | 'Formal') => {
    setActiveTab(kur);
    setFormData({
      ...formData,
      kurikulum: kur,
      mataPelajaran: kur === 'Diniyah' ? mapelDiniyahOptions[0] : mapelFormalOptions[0]
    });
  };

  const handleOpenModal = () => {
    setIsModalInputOpen(true);
  };

  const handleSubmitNilai = (e: React.FormEvent) => {
    e.preventDefault();
    const santri = santriList.find(s => s.id === formData.santriId);
    if (!santri) return;

    addNilai({
      santriId: santri.id,
      namaSantri: santri.namaLengkap,
      nis: santri.nis,
      kurikulum: activeTab,
      mataPelajaran: formData.mataPelajaran,
      nilaiTugas: Number(formData.nilaiTugas),
      nilaiUts: Number(formData.nilaiUts),
      nilaiUas: Number(formData.nilaiUas),
      catatan: formData.catatan
    });

    setIsModalInputOpen(false);
  };

  const filteredNilai = nilaiList.filter(n => {
    const matchKur = n.kurikulum === activeTab;
    const matchSearch = n.namaSantri.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        n.nis.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        n.mataPelajaran.toLowerCase().includes(searchQuery.toLowerCase());
    return matchKur && matchSearch;
  });

  const canEdit = activeRole === 'Super Admin' || activeRole === 'Ustadz/Pengajar';

  // Rapor data for selected santri
  const santriForRapor = santriList.find(s => s.id === selectedSantriIdForRapor);
  const raporNilaiSantri = nilaiList.filter(n => n.santriId === selectedSantriIdForRapor);

  return (
    <div className="space-y-6">
      
      {/* Header & Tabs */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Modul Akademik & e-Rapor</h2>
          <p className="text-xs text-slate-500 mt-0.5">Penilaian Madrasah Diniyah (Kitab) & Sekolah Formal (SMP/SMA) terpadu.</p>
        </div>
        
        {canEdit && (
          <button
            onClick={handleOpenModal}
            className="inline-flex items-center justify-center space-x-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-emerald-700/20 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Input Nilai Santri</span>
          </button>
        )}
      </div>

      {/* Curriculum Switcher Tabs */}
      <div className="flex bg-slate-200/80 p-1 rounded-2xl max-w-md">
        <button
          onClick={() => handleKurikulumTabChange('Diniyah')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
            activeTab === 'Diniyah' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4 text-emerald-700" />
          <span>Madrasah Diniyah (Kitab)</span>
        </button>
        <button
          onClick={() => handleKurikulumTabChange('Formal')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
            activeTab === 'Formal' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Award className="w-4 h-4 text-emerald-700" />
          <span>Sekolah Formal (SMP/SMA)</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari santri, NIS, atau mata pelajaran..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:border-emerald-600"
          />
        </div>
      </div>

      {/* Nilai Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
              <tr>
                <th className="py-3.5 px-4">Santri</th>
                <th className="py-3.5 px-4">NIS</th>
                <th className="py-3.5 px-4">Mata Pelajaran ({activeTab})</th>
                <th className="py-3.5 px-4 text-center">Tugas (30%)</th>
                <th className="py-3.5 px-4 text-center">UTS (30%)</th>
                <th className="py-3.5 px-4 text-center">UAS (40%)</th>
                <th className="py-3.5 px-4 text-center">Nilai Akhir</th>
                <th className="py-3.5 px-4">Predikat</th>
                <th className="py-3.5 px-4 text-right">Aksi e-Rapor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredNilai.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-500">
                    Belum ada data nilai untuk kurikulum {activeTab}.
                  </td>
                </tr>
              ) : (
                filteredNilai.map(nil => (
                  <tr key={nil.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4 font-bold text-slate-900">{nil.namaSantri}</td>
                    <td className="py-3 px-4 font-mono text-slate-600">{nil.nis}</td>
                    <td className="py-3 px-4 font-semibold text-slate-800">{nil.mataPelajaran}</td>
                    <td className="py-3 px-4 text-center text-slate-600">{nil.nilaiTugas}</td>
                    <td className="py-3 px-4 text-center text-slate-600">{nil.nilaiUts}</td>
                    <td className="py-3 px-4 text-center text-slate-600">{nil.nilaiUas}</td>
                    <td className="py-3 px-4 text-center font-black text-emerald-800 text-sm">{nil.nilaiAkhir}</td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-bold rounded-lg text-xs">
                        {nil.predikat}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => setSelectedSantriIdForRapor(nil.santriId)}
                          className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-xl font-bold transition flex items-center space-x-1.5"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Pratinjau Rapor</span>
                        </button>
                        {canEdit && (
                          <button
                            onClick={() => {
                              if (confirm('Hapus data nilai ini?')) deleteNilai(nil.id);
                            }}
                            className="p-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-500 rounded-lg transition"
                            title="Hapus Nilai"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Input Nilai Modal */}
      {isModalInputOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-base font-bold text-slate-900">Input Nilai ({activeTab})</h3>
              <button onClick={() => setIsModalInputOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitNilai} className="space-y-4">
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

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mata Pelajaran ({activeTab})</label>
                <select
                  value={formData.mataPelajaran}
                  onChange={(e) => setFormData({ ...formData, mataPelajaran: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700"
                >
                  {(activeTab === 'Diniyah' ? mapelDiniyahOptions : mapelFormalOptions).map(mapel => (
                    <option key={mapel} value={mapel}>{mapel}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nilai Tugas (30%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={formData.nilaiTugas}
                    onChange={(e) => setFormData({ ...formData, nilaiTugas: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nilai UTS (30%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={formData.nilaiUts}
                    onChange={(e) => setFormData({ ...formData, nilaiUts: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nilai UAS (40%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={formData.nilaiUas}
                    onChange={(e) => setFormData({ ...formData, nilaiUas: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Ustadz Pengampu</label>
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
                  onClick={() => setIsModalInputOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 shadow-md"
                >
                  Simpan Nilai & Hitung Rapor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pratinjau / Cetak e-Rapor Modal */}
      {selectedSantriIdForRapor && santriForRapor && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-8 shadow-2xl border border-slate-200 my-8">
            
            {/* Header Rapor Resmi Pesantren */}
            <div className="text-center pb-6 border-b-2 border-slate-800 mb-6">
              <div className="flex items-center justify-center space-x-3 mb-2">
                <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center font-bold text-xl">
                  PP
                </div>
                <div>
                  <h2 className="text-lg font-black uppercase tracking-wider text-slate-900">Pondok Pesantren Modern Al-Ihsan</h2>
                  <p className="text-xs text-slate-600 font-medium">Laporan Hasil Belajar Santri (e-Rapor) • Tahun Ajaran {tahunAjaran}</p>
                </div>
              </div>
            </div>

            {/* Biodata Santri Rapor */}
            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl mb-6 text-xs">
              <div>
                <p className="text-slate-500">Nama Lengkap:</p>
                <p className="font-bold text-slate-900 text-sm">{santriForRapor.namaLengkap}</p>
              </div>
              <div>
                <p className="text-slate-500">Nomor Induk Santri (NIS):</p>
                <p className="font-bold font-mono text-slate-900">{santriForRapor.nis}</p>
              </div>
              <div>
                <p className="text-slate-500">Kelas Formal / Diniyah:</p>
                <p className="font-bold text-slate-900">{santriForRapor.kelasFormal} ({santriForRapor.kelasDiniyah})</p>
              </div>
              <div>
                <p className="text-slate-500">Kamar Asrama:</p>
                <p className="font-bold text-slate-900">{santriForRapor.namaKamar}</p>
              </div>
            </div>

            {/* Nilai Rapor Table */}
            <div className="mb-6">
              <h3 className="font-bold text-slate-800 text-sm mb-3">Daftar Nilai & Pencapaian Belajar</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border border-slate-200">
                  <thead className="bg-slate-100 text-slate-700 font-semibold uppercase">
                    <tr>
                      <th className="py-2.5 px-3 border-b">Mata Pelajaran</th>
                      <th className="py-2.5 px-3 border-b text-center">Tugas</th>
                      <th className="py-2.5 px-3 border-b text-center">UTS</th>
                      <th className="py-2.5 px-3 border-b text-center">UAS</th>
                      <th className="py-2.5 px-3 border-b text-center">Akhir</th>
                      <th className="py-2.5 px-3 border-b">Predikat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {raporNilaiSantri.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-6 text-center text-slate-500">Belum ada nilai yang diinput untuk santri ini.</td>
                      </tr>
                    ) : (
                      raporNilaiSantri.map(n => (
                        <tr key={n.id}>
                          <td className="py-2.5 px-3 font-bold text-slate-800">{n.mataPelajaran} <span className="text-[10px] text-slate-500 font-normal">({n.kurikulum})</span></td>
                          <td className="py-2.5 px-3 text-center">{n.nilaiTugas}</td>
                          <td className="py-2.5 px-3 text-center">{n.nilaiUts}</td>
                          <td className="py-2.5 px-3 text-center">{n.nilaiUas}</td>
                          <td className="py-2.5 px-3 text-center font-bold text-emerald-800">{n.nilaiAkhir}</td>
                          <td className="py-2.5 px-3"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">{n.predikat}</span></td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tanda Tangan & Footer */}
            <div className="flex justify-between items-center pt-8 border-t border-slate-200 text-xs text-slate-700 mt-8">
              <div className="text-center">
                <p>Mengetahui,</p>
                <p className="font-bold">Orang Tua / Wali Santri</p>
                <div className="h-16"></div>
                <p className="font-bold underline">{santriForRapor.namaWali}</p>
              </div>
              <div className="text-center">
                <p>Bandung, 26 November 2026</p>
                <p className="font-bold">Kepala Pesantren / Wali Kelas</p>
                <div className="h-16"></div>
                <p className="font-bold underline">Ustadz H. Abdullah, Lc.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 mt-8 pt-4 border-t border-slate-100 print:hidden">
              <button
                onClick={() => setSelectedSantriIdForRapor(null)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Tutup Pratinjau
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 shadow-md flex items-center space-x-2"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak e-Rapor Resmi</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
