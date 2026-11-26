import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Santri, SantriStatus, Gender } from '../types';
import { SantriDetailView } from './SantriDetailView';
import { 
  Search, 
  Filter, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  Phone, 
  MapPin, 
  X, 
  Check, 
  Users,
  Home,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const SantriView: React.FC = () => {
  const { santriList, kamarList, addSantri, updateSantri, deleteSantri, selectedSantriId, setSelectedSantriId } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterKelas, setFilterKelas] = useState('Semua');
  const [filterKamar, setFilterKamar] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');

  // Modal State for Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSantri, setEditingSantri] = useState<Santri | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    nis: '',
    namaLengkap: '',
    panggilan: '',
    jenisKelamin: 'Laki-laki' as Gender,
    tempatLahir: '',
    tanggalLahir: '2012-01-01',
    namaWali: '',
    noWaWali: '',
    alamat: '',
    kelasFormal: 'Kelas 7 SMP',
    kelasDiniyah: 'Ula 1',
    kamarId: kamarList[0]?.id || 'kamar-1',
    namaKamar: kamarList[0]?.namaKamar || 'Al-Ghazali 01',
    status: 'Aktif' as SantriStatus,
    fotoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    tanggalMasuk: '2026-07-15',
    poinDisiplin: 100,
    catatanKesehatan: 'Sehat walafiat.',
    hafalanJuz: 1,
    sppStatusBulanIni: 'Belum Lunas' as ('Lunas' | 'Belum Lunas' | 'Sebagian' | 'Menunggu Verifikasi')
  });

  // If a santri is selected for detail view, render detail view
  if (selectedSantriId) {
    return <SantriDetailView />;
  }

  const handleOpenAddModal = () => {
    setEditingSantri(null);
    setFormData({
      nis: `20260${Math.floor(100 + Math.random() * 900)}`,
      namaLengkap: '',
      panggilan: '',
      jenisKelamin: 'Laki-laki',
      tempatLahir: 'Bandung',
      tanggalLahir: '2012-05-10',
      namaWali: '',
      noWaWali: '081234567890',
      alamat: '',
      kelasFormal: 'Kelas 7 SMP',
      kelasDiniyah: 'Ula 1',
      kamarId: kamarList[0]?.id || 'kamar-1',
      namaKamar: kamarList[0]?.namaKamar || 'Al-Ghazali 01',
      status: 'Aktif',
      fotoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
      tanggalMasuk: '2026-07-15',
      poinDisiplin: 100,
      catatanKesehatan: 'Sehat.',
      hafalanJuz: 1,
      sppStatusBulanIni: 'Belum Lunas'
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (santri: Santri) => {
    setEditingSantri(santri);
    setFormData({
      nis: santri.nis,
      namaLengkap: santri.namaLengkap,
      panggilan: santri.panggilan,
      jenisKelamin: santri.jenisKelamin,
      tempatLahir: santri.tempatLahir,
      tanggalLahir: santri.tanggalLahir,
      namaWali: santri.namaWali,
      noWaWali: santri.noWaWali,
      alamat: santri.alamat,
      kelasFormal: santri.kelasFormal,
      kelasDiniyah: santri.kelasDiniyah,
      kamarId: santri.kamarId,
      namaKamar: santri.namaKamar,
      status: santri.status,
      fotoUrl: santri.fotoUrl,
      tanggalMasuk: santri.tanggalMasuk,
      poinDisiplin: santri.poinDisiplin,
      catatanKesehatan: santri.catatanKesehatan,
      hafalanJuz: santri.hafalanJuz,
      sppStatusBulanIni: santri.sppStatusBulanIni
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.namaLengkap || !formData.nis) {
      alert('Nama lengkap dan NIS wajib diisi.');
      return;
    }

    const selectedKamarObj = kamarList.find(k => k.id === formData.kamarId);
    const updatedData = {
      ...formData,
      namaKamar: selectedKamarObj ? selectedKamarObj.namaKamar : formData.namaKamar
    };

    if (editingSantri) {
      updateSantri(editingSantri.id, updatedData);
    } else {
      addSantri(updatedData);
    }
    setIsModalOpen(false);
  };

  const filteredSantri = santriList.filter(santri => {
    const matchSearch = santri.namaLengkap.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        santri.nis.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        santri.namaWali.toLowerCase().includes(searchQuery.toLowerCase());
    const matchKelas = filterKelas === 'Semua' || santri.kelasFormal.includes(filterKelas);
    const matchKamar = filterKamar === 'Semua' || santri.namaKamar === filterKamar;
    const matchStatus = filterStatus === 'Semua' || santri.status === filterStatus;

    return matchSearch && matchKelas && matchKamar && matchStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Data Induk Santri & Asrama</h2>
          <p className="text-xs text-slate-500 mt-0.5">Kelola data biodata, kelas formal, diniyah, dan kamar asrama santri.</p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="inline-flex items-center justify-center space-x-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-emerald-700/20 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Santri Baru</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari nama, NIS, atau wali..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:border-emerald-600 transition"
          />
        </div>

        <div>
          <select
            value={filterKelas}
            onChange={(e) => setFilterKelas(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:border-emerald-600 transition font-medium text-slate-700"
          >
            <option value="Semua">Semua Kelas Formal</option>
            <option value="Kelas 7">Kelas 7 SMP</option>
            <option value="Kelas 8">Kelas 8 SMP</option>
            <option value="Kelas 9">Kelas 9 SMP</option>
            <option value="Kelas 10">Kelas 10 SMA</option>
          </select>
        </div>

        <div>
          <select
            value={filterKamar}
            onChange={(e) => setFilterKamar(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:border-emerald-600 transition font-medium text-slate-700"
          >
            <option value="Semua">Semua Kamar Asrama</option>
            {kamarList.map(k => (
              <option key={k.id} value={k.namaKamar}>{k.namaKamar}</option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:border-emerald-600 transition font-medium text-slate-700"
          >
            <option value="Semua">Semua Status Santri</option>
            <option value="Aktif">Aktif</option>
            <option value="Cuti">Cuti</option>
            <option value="Boyong">Boyong</option>
          </select>
        </div>
      </div>

      {/* Santri Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold">
              <tr>
                <th className="py-3.5 px-4">Santri</th>
                <th className="py-3.5 px-4">NIS</th>
                <th className="py-3.5 px-4">Gender</th>
                <th className="py-3.5 px-4">Kelas Formal</th>
                <th className="py-3.5 px-4">Kamar Asrama</th>
                <th className="py-3.5 px-4">Wali / No WA</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSantri.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500">
                    Tidak ada santri yang sesuai dengan kriteria pencarian.
                  </td>
                </tr>
              ) : (
                filteredSantri.map(santri => (
                  <tr key={santri.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <img src={santri.fotoUrl} alt="" className="w-9 h-9 rounded-xl object-cover border border-slate-200 shrink-0" />
                        <div>
                          <button
                            onClick={() => setSelectedSantriId(santri.id)}
                            className="font-bold text-slate-900 hover:text-emerald-700 text-left transition font-sans"
                          >
                            {santri.namaLengkap}
                          </button>
                          <p className="text-[10px] text-slate-500 font-medium">Panggilan: {santri.panggilan}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-600">{santri.nis}</td>
                    <td className="py-3 px-4 text-slate-600">{santri.jenisKelamin}</td>
                    <td className="py-3 px-4 text-slate-700 font-medium">
                      {santri.kelasFormal}
                      <span className="block text-[10px] text-slate-400">Diniyah: {santri.kelasDiniyah}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 bg-amber-50 text-amber-800 rounded-lg text-[11px] font-bold border border-amber-200">
                        {santri.namaKamar}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-800">{santri.namaWali}</p>
                      <a href={`https://wa.me/${santri.noWaWali}`} target="_blank" rel="noreferrer" className="text-[10px] text-emerald-700 hover:underline flex items-center mt-0.5">
                        <Phone className="w-3 h-3 mr-1" /> {santri.noWaWali}
                      </a>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        santri.status === 'Aktif' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                        santri.status === 'Cuti' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                        'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {santri.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end space-x-1.5">
                        <button
                          onClick={() => setSelectedSantriId(santri.id)}
                          title="Lihat Profil Detail"
                          className="p-1.5 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 rounded-lg transition"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleOpenEditModal(santri)}
                          title="Edit Santri"
                          className="p-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 rounded-lg transition"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Hapus data santri ${santri.namaLengkap}?`)) {
                              deleteSantri(santri.id);
                            }
                          }}
                          title="Hapus Santri"
                          className="p-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <span>Menampilkan <strong>{filteredSantri.length}</strong> dari total <strong>{santriList.length}</strong> santri</span>
          <span className="mt-2 sm:mt-0">Data tersimpan otomatis di localStorage browser</span>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h3 className="text-lg font-bold text-slate-900">
                {editingSantri ? 'Edit Data Santri' : 'Tambah Santri Baru'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nomor Induk Santri (NIS) *</label>
                  <input
                    type="text"
                    required
                    value={formData.nis}
                    onChange={(e) => setFormData({ ...formData, nis: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap Santri *</label>
                  <input
                    type="text"
                    required
                    value={formData.namaLengkap}
                    onChange={(e) => setFormData({ ...formData, namaLengkap: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nama Panggilan</label>
                  <input
                    type="text"
                    value={formData.panggilan}
                    onChange={(e) => setFormData({ ...formData, panggilan: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Jenis Kelamin</label>
                  <select
                    value={formData.jenisKelamin}
                    onChange={(e) => setFormData({ ...formData, jenisKelamin: e.target.value as Gender })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nama Orang Tua / Wali</label>
                  <input
                    type="text"
                    value={formData.namaWali}
                    onChange={(e) => setFormData({ ...formData, namaWali: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nomor WhatsApp Wali</label>
                  <input
                    type="text"
                    value={formData.noWaWali}
                    onChange={(e) => setFormData({ ...formData, noWaWali: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kelas Formal</label>
                  <select
                    value={formData.kelasFormal}
                    onChange={(e) => setFormData({ ...formData, kelasFormal: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
                  >
                    <option value="Kelas 7 SMP">Kelas 7 SMP</option>
                    <option value="Kelas 8 SMP">Kelas 8 SMP</option>
                    <option value="Kelas 9 SMP">Kelas 9 SMP</option>
                    <option value="Kelas 10 SMA">Kelas 10 SMA</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kelas Diniyah</label>
                  <select
                    value={formData.kelasDiniyah}
                    onChange={(e) => setFormData({ ...formData, kelasDiniyah: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
                  >
                    <option value="Ula 1">Ula 1</option>
                    <option value="Ula 2">Ula 2</option>
                    <option value="Wustha 1">Wustha 1</option>
                    <option value="Wustha 2">Wustha 2</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kamar Asrama</label>
                  <select
                    value={formData.kamarId}
                    onChange={(e) => setFormData({ ...formData, kamarId: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
                  >
                    {kamarList.map(k => (
                      <option key={k.id} value={k.id}>{k.namaKamar} ({k.gedung})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Status Santri</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as SantriStatus })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Cuti">Cuti</option>
                    <option value="Boyong">Boyong</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Alamat Lengkap</label>
                <textarea
                  rows={2}
                  value={formData.alamat}
                  onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
                ></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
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
                  {editingSantri ? 'Simpan Perubahan' : 'Tambah Santri'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
