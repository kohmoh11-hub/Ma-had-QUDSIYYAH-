import React from 'react';
import { useApp } from '../context/AppContext';
import { Settings, ShieldCheck, RotateCcw, Database } from 'lucide-react';

export const PengaturanView: React.FC = () => {
  const { seedDummyData, tahunAjaran, setTahunAjaran, santriList } = useApp();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="text-xl font-black text-slate-900 tracking-tight">Pengaturan Sistem & Database Supabase</h2>
        <p className="text-xs text-slate-500 mt-0.5">Konfigurasi tahun ajaran, sinkronisasi cloud database Supabase, dan inisialisasi data.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-800 mb-2">Tahun Ajaran Aktif</h3>
          <p className="text-xs text-slate-500 mb-3">Tahun ajaran yang aktif saat ini untuk seluruh laporan akademik dan keuangan.</p>
          <select
            value={tahunAjaran}
            onChange={(e) => setTahunAjaran(e.target.value)}
            className="w-full sm:w-72 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-hidden"
          >
            <option value="2026/2027 - Ganjil">2026/2027 - Ganjil</option>
            <option value="2025/2026 - Genap">2025/2026 - Genap</option>
            <option value="2025/2026 - Ganjil">2025/2026 - Ganjil</option>
          </select>
        </div>

        <hr className="border-slate-100" />

        <div>
          <h3 className="text-sm font-bold text-slate-800 mb-2">Inisialisasi Database Cloud (Supabase)</h3>
          <p className="text-xs text-slate-500 mb-3">
            {santriList.length === 0 
              ? 'Tabel santri di Supabase saat ini masih kosong. Klik tombol di bawah untuk mengisi data awal (Seed Dummy Data).' 
              : `Database terhubung ke Supabase. Saat ini terdapat ${santriList.length} data santri di server.`}
          </p>
          <button
            onClick={() => {
              seedDummyData();
            }}
            className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl transition flex items-center space-x-2 shadow-md"
          >
            <Database className="w-4 h-4" />
            <span>Isi Data Awal (Seed Dummy Data)</span>
          </button>
        </div>
      </div>

    </div>
  );
};
