import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Perizinan, JenisIzin } from '../types';
import { FileText, Plus, CheckCircle2, AlertCircle, Printer, X, Clock } from 'lucide-react';

export const PerizinanView: React.FC = () => {
  const { perizinanList, addPerizinan, updatePerizinanStatus, deletePerizinan, santriList, activeRole } = useApp();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIzinForPrint, setSelectedIzinForPrint] = useState<Perizinan | null>(null);

  const [formData, setFormData] = useState({
    santriId: santriList[0]?.id || '',
    jenisIzin: 'Pulang ke Rumah' as JenisIzin,
    keperluan: '',
    tanggalMulai: '2026-11-26 08:00',
    tanggalKembali: '2026-11-28 17:00'
  });

  const canManage = activeRole === 'Super Admin' || activeRole === 'Musyrif';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const santri = santriList.find(s => s.id === formData.santriId);
    if (!santri) return;

    addPerizinan({
      santriId: santri.id,
      namaSantri: santri.namaLengkap,
      nis: santri.nis,
      kamar: santri.namaKamar,
      jenisIzin: formData.jenisIzin,
      keperluan: formData.keperluan,
      tanggalMulai: formData.tanggalMulai,
      tanggalKembali: formData.tanggalKembali,
      izinOleh: canManage ? 'Musyrif Asrama' : 'Wali Santri'
    });

    setIsModalOpen(false);
    setFormData({
      santriId: santriList[0]?.id || '',
      jenisIzin: 'Pulang ke Rumah',
      keperluan: '',
      tanggalMulai: '2026-11-26 08:00',
      tanggalKembali: '2026-11-28 17:00'
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Modul Perizinan Santri (Pulang & Keluar)</h2>
          <p className="text-xs text-slate-500 mt-0.5">Pengajuan, persetujuan musyrif, cetak surat jalan, dan kontrol kepulangan santri.</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center space-x-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-emerald-700/20 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Pengajuan Izin Baru</span>
        </button>
      </div>

      {/* Perizinan Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
              <tr>
                <th className="py-3.5 px-4">Santri</th>
                <th className="py-3.5 px-4">Kamar</th>
                <th className="py-3.5 px-4">Jenis Izin</th>
                <th className="py-3.5 px-4">Keperluan</th>
                <th className="py-3.5 px-4">Berangkat s.d. Kembali</th>
                <th className="py-3.5 px-4">Status & Kontrol</th>
                <th className="py-3.5 px-4 text-right">Aksi & Surat Jalan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {perizinanList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    Tidak ada perizinan aktif saat ini.
                  </td>
                </tr>
              ) : (
                perizinanList.map(izin => {
                  // Check if overdue / terlambat
                  const isOverdue = izin.status === 'Sedang Izin' && new Date(izin.tanggalKembali) < new Date('2026-11-26 23:59');
                  const displayStatus = isOverdue ? 'Terlambat Kembali' : izin.status;

                  return (
                    <tr key={izin.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3 px-4 font-bold text-slate-900">
                        {izin.namaSantri}
                        <span className="block font-mono text-[10px] text-slate-400">NIS: {izin.nis}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{izin.kamar}</td>
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-0.5 bg-blue-50 text-blue-800 font-bold rounded-lg text-[10px] border border-blue-200">
                          {izin.jenisIzin}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-800 font-medium">{izin.keperluan}</td>
                      <td className="py-3 px-4 text-slate-600">
                        {izin.tanggalMulai}
                        <span className="block text-[10px] text-slate-400">s.d {izin.tanggalKembali}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          displayStatus === 'Disetujui' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          displayStatus === 'Sedang Izin' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                          displayStatus === 'Terlambat Kembali' ? 'bg-rose-100 text-rose-800 border border-rose-300 animate-pulse' :
                          displayStatus === 'Sudah Kembali' ? 'bg-slate-100 text-slate-700' :
                          'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}>
                          {displayStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          
                          {/* Cetak Surat Jalan */}
                          {(izin.status === 'Disetujui' || izin.status === 'Sedang Izin' || izin.status === 'Sudah Kembali') && (
                            <button
                              onClick={() => setSelectedIzinForPrint(izin)}
                              className="px-2.5 py-1.5 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 rounded-lg text-[11px] font-bold transition flex items-center space-x-1"
                              title="Cetak Surat Jalan Izin"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>Surat Jalan</span>
                            </button>
                          )}

                          {/* Musyrif actions */}
                          {canManage && izin.status === 'Menunggu' && (
                            <button
                              onClick={() => updatePerizinanStatus(izin.id, 'Disetujui')}
                              className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-[11px] font-bold hover:bg-emerald-700 transition shadow-xs"
                            >
                              Setujui Izin
                            </button>
                          )}

                          {canManage && izin.status === 'Disetujui' && (
                            <button
                              onClick={() => updatePerizinanStatus(izin.id, 'Sedang Izin')}
                              className="px-3 py-1.5 bg-amber-600 text-white rounded-lg text-[11px] font-bold hover:bg-amber-700 transition"
                            >
                              Konfirmasi Berangkat
                            </button>
                          )}

                          {canManage && (izin.status === 'Sedang Izin' || isOverdue) && (
                            <button
                              onClick={() => updatePerizinanStatus(izin.id, 'Sudah Kembali')}
                              className="px-3 py-1.5 bg-emerald-700 text-white rounded-lg text-[11px] font-bold hover:bg-emerald-800 transition shadow-xs"
                            >
                              Konfirmasi Kembali
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Pengajuan Izin */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-base font-bold text-slate-900">Form Pengajuan Perizinan Santri</h3>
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

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Jenis Perizinan</label>
                <select
                  value={formData.jenisIzin}
                  onChange={(e) => setFormData({ ...formData, jenisIzin: e.target.value as JenisIzin })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700"
                >
                  <option value="Pulang ke Rumah">Pulang ke Rumah</option>
                  <option value="Keluar Kompleks Sementara">Keluar Kompleks Sementara</option>
                  <option value="Sakit ke RS">Sakit ke RS / Berobat</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Alasan / Keperluan Izin</label>
                <textarea
                  rows={2}
                  required
                  value={formData.keperluan}
                  onChange={(e) => setFormData({ ...formData, keperluan: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700"
                  placeholder="Contoh: Menghadiri walimatul ursy keluarga di Bandung"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Waktu Berangkat</label>
                  <input
                    type="text"
                    required
                    value={formData.tanggalMulai}
                    onChange={(e) => setFormData({ ...formData, tanggalMulai: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Estimasi Kembali</label>
                  <input
                    type="text"
                    required
                    value={formData.tanggalKembali}
                    onChange={(e) => setFormData({ ...formData, tanggalKembali: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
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
                  Ajukan Perizinan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Surat Jalan Modal */}
      {selectedIzinForPrint && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl border border-slate-200 my-8">
            
            <div className="text-center pb-6 border-b-2 border-slate-800 mb-6">
              <h2 className="text-lg font-black uppercase tracking-wider text-slate-900">Pondok Pesantren Modern Al-Ihsan</h2>
              <p className="text-xs text-slate-600 font-bold uppercase mt-1">SURAT JALAN / IZIN KELUAR KOMPLEKS SANTRI</p>
              <p className="text-[11px] text-slate-500 font-mono mt-0.5">Nomor: SJ / {selectedIzinForPrint.id} / XI / 2026</p>
            </div>

            <div className="space-y-4 text-xs text-slate-800 mb-8 bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-slate-500">Nama Santri:</span>
                  <p className="font-bold text-sm">{selectedIzinForPrint.namaSantri}</p>
                </div>
                <div>
                  <span className="text-slate-500">Nomor Induk (NIS):</span>
                  <p className="font-bold font-mono">{selectedIzinForPrint.nis}</p>
                </div>
                <div>
                  <span className="text-slate-500">Kamar Asrama:</span>
                  <p className="font-bold">{selectedIzinForPrint.kamar}</p>
                </div>
                <div>
                  <span className="text-slate-500">Jenis Perizinan:</span>
                  <p className="font-bold text-emerald-800">{selectedIzinForPrint.jenisIzin}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <span className="text-slate-500">Keperluan:</span>
                <p className="font-bold text-slate-900">{selectedIzinForPrint.keperluan}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200">
                <div>
                  <span className="text-slate-500">Waktu Berangkat:</span>
                  <p className="font-bold">{selectedIzinForPrint.tanggalMulai}</p>
                </div>
                <div>
                  <span className="text-slate-500">Wajib Kembali:</span>
                  <p className="font-bold text-rose-700">{selectedIzinForPrint.tanggalKembali}</p>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-600 italic mb-8 bg-amber-50 p-3 rounded-xl border border-amber-200">
              * Surat jalan ini sah diberikan kepada santri yang bersangkutan untuk meninggalkan kompleks pondok pesantren dan wajib dikembalikan kepada petugas piket / musyrif saat tiba kembali di pondok.
            </p>

            <div className="flex justify-between items-center pt-6 border-t border-slate-200 text-xs text-slate-700">
              <div className="text-center">
                <p>Mengetahui,</p>
                <p className="font-bold">Petugas Keamanan / Musyrif</p>
                <div className="h-14"></div>
                <p className="font-bold underline">Ustadz Ahmad Fauzi, S.Pd.</p>
              </div>
              <div className="text-center">
                <p>Bandung, 26 November 2026</p>
                <p className="font-bold">Pengasuh Pesantren</p>
                <div className="h-14"></div>
                <p className="font-bold underline">K.H. M. Ihsan, Lc.</p>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-8 pt-4 border-t border-slate-100 print:hidden">
              <button
                onClick={() => setSelectedIzinForPrint(null)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Tutup
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 shadow-md flex items-center space-x-2"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak Surat Jalan Resmi</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
