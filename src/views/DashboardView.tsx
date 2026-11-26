import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  Home, 
  Wallet, 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  TrendingUp, 
  ArrowRight,
  ShieldCheck,
  BookOpen
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { santriList, kamarList, tagihanList, perizinanList, activeRole, setCurrentView, setSelectedSantriId } = useApp();

  // Calculate statistics
  const totalSantriAktif = santriList.filter(s => s.status === 'Aktif').length;
  const totalKamar = kamarList.length;
  const totalKapasitas = kamarList.reduce((acc, k) => acc + k.kapasitas, 0);
  const totalTerisi = kamarList.reduce((acc, k) => acc + k.terisi, 0);

  // SPP November 2026 stats
  const sppBulanIni = tagihanList.filter(t => t.bulan === 'November 2026');
  const sppLunas = sppBulanIni.filter(t => t.status === 'Lunas').length;
  const sppPending = sppBulanIni.filter(t => t.status === 'Menunggu Verifikasi').length;
  const sppBelum = sppBulanIni.filter(t => t.status === 'Belum Lunas').length;

  // Santri sedang izin
  const izinAktifCount = perizinanList.filter(p => p.status === 'Sedang Izin' || p.status === 'Disetujui').length;

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-emerald-900/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-emerald-600/40">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>SIAKAD Pesantren Modern Al-Ihsan • Role: {activeRole}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
            Selamat Datang, {activeRole === 'Wali Santri' ? 'H. Budi Santoso (Wali Murid)' : activeRole}
          </h2>
          <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
            Sistem informasi manajemen pondok pesantren terpadu. Pantau perkembangan akademik santri, asrama, keuangan syahriah, perizinan, dan kedisiplinan secara real-time.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={() => setCurrentView('santri')}
              className="bg-white text-emerald-900 px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-50 transition shadow-md flex items-center space-x-2"
            >
              <Users className="w-4 h-4 text-emerald-700" />
              <span>Kelola Data Santri</span>
            </button>
            <button
              onClick={() => setCurrentView('perizinan')}
              className="bg-emerald-900/80 hover:bg-emerald-900 text-white px-4 py-2 rounded-xl text-xs font-bold transition border border-emerald-600/50 flex items-center space-x-2"
            >
              <FileText className="w-4 h-4 text-emerald-300" />
              <span>Modul Perizinan Santri</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary Statistic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Total Santri Aktif */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition shadow-xs">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
              Aktif Belajar
            </span>
          </div>
          <h3 className="text-2xl font-black text-slate-800">{totalSantriAktif} <span className="text-xs font-normal text-slate-500">Santri</span></h3>
          <p className="text-xs text-slate-500 mt-1">Total seluruh santri terdaftar</p>
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-emerald-700">
            <span>Putra: {santriList.filter(s => s.jenisKelamin === 'Laki-laki' && s.status === 'Aktif').length} | Putri: {santriList.filter(s => s.jenisKelamin === 'Perempuan' && s.status === 'Aktif').length}</span>
            <button onClick={() => setCurrentView('santri')} className="hover:underline flex items-center">Lihat <ArrowRight className="w-3 h-3 ml-1" /></button>
          </div>
        </div>

        {/* Card 2: Kamar Asrama */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition shadow-xs">
              <Home className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
              Asrama
            </span>
          </div>
          <h3 className="text-2xl font-black text-slate-800">{totalTerisi} <span className="text-xs font-normal text-slate-500">/ {totalKapasitas} Bed</span></h3>
          <p className="text-xs text-slate-500 mt-1">Okupansi {totalKamar} Kamar Asrama</p>
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-amber-700">
            <span>Tingkat Terisi: {Math.round((totalTerisi / totalKapasitas) * 100)}%</span>
            <button onClick={() => setCurrentView('asrama')} className="hover:underline flex items-center">Detail <ArrowRight className="w-3 h-3 ml-1" /></button>
          </div>
        </div>

        {/* Card 3: Status Pembayaran SPP */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition shadow-xs">
              <Wallet className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
              SPP Nov
            </span>
          </div>
          <h3 className="text-2xl font-black text-slate-800">{sppLunas} <span className="text-xs font-normal text-slate-500">/ {sppBulanIni.length} Lunas</span></h3>
          <p className="text-xs text-slate-500 mt-1">{sppPending} Menunggu Verifikasi</p>
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-blue-700">
            <span>Belum: {sppBelum} santri</span>
            <button onClick={() => setCurrentView('keuangan')} className="hover:underline flex items-center">Bayar <ArrowRight className="w-3 h-3 ml-1" /></button>
          </div>
        </div>

        {/* Card 4: Santri Sedang Izin */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-700 group-hover:bg-purple-600 group-hover:text-white transition shadow-xs">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full">
              Perizinan
            </span>
          </div>
          <h3 className="text-2xl font-black text-slate-800">{izinAktifCount} <span className="text-xs font-normal text-slate-500">Santri Izin</span></h3>
          <p className="text-xs text-slate-500 mt-1">Pulang / Keluar kompleks</p>
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-purple-700">
            <span>{perizinanList.filter(p => p.status === 'Menunggu').length} Menunggu Persetujuan</span>
            <button onClick={() => setCurrentView('perizinan')} className="hover:underline flex items-center">Kelola <ArrowRight className="w-3 h-3 ml-1" /></button>
          </div>
        </div>

      </div>

      {/* Grid Content: Quick Widgets & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Santri Terbaru */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-800 text-base">Daftar Santri Terbaru</h3>
                <p className="text-xs text-slate-500">Santri yang terdaftar dalam sistem</p>
              </div>
              <button
                onClick={() => setCurrentView('santri')}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center"
              >
                Lihat Semua ({santriList.length}) <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="pb-3 font-semibold">Santri</th>
                    <th className="pb-3 font-semibold">NIS</th>
                    <th className="pb-3 font-semibold">Kelas</th>
                    <th className="pb-3 font-semibold">Kamar</th>
                    <th className="pb-3 font-semibold">SPP</th>
                    <th className="pb-3 font-semibold text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {santriList.slice(0, 5).map(santri => (
                    <tr key={santri.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3">
                        <div className="flex items-center space-x-3">
                          <img src={santri.fotoUrl} alt="" className="w-8 h-8 rounded-xl object-cover border border-slate-200" />
                          <div>
                            <button 
                              onClick={() => {
                                setSelectedSantriId(santri.id);
                                setCurrentView('santri');
                              }}
                              className="font-bold text-slate-800 hover:text-emerald-700 text-left transition"
                            >
                              {santri.namaLengkap}
                            </button>
                            <p className="text-[10px] text-slate-500">{santri.namaWali}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 font-mono text-slate-600">{santri.nis}</td>
                      <td className="py-3 text-slate-600">{santri.kelasFormal}</td>
                      <td className="py-3 text-slate-600">{santri.namaKamar}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          santri.sppStatusBulanIni === 'Lunas' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          santri.sppStatusBulanIni === 'Menunggu Verifikasi' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                          'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}>
                          {santri.sppStatusBulanIni}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => {
                            setSelectedSantriId(santri.id);
                            setCurrentView('santri');
                          }}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 rounded-lg text-[11px] font-semibold transition"
                        >
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Agenda & Asrama */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="font-bold text-slate-800 text-base mb-3 flex items-center">
              <BookOpen className="w-4 h-4 text-emerald-700 mr-2" />
              <span>Agenda Pesantren</span>
            </h3>

            <div className="space-y-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">28 Nov 2026</span>
                <h4 className="font-bold text-slate-800 text-xs mt-1.5">Imtihan & Ujian Hafalan Al-Quran</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Ujian tasmi' hafalan 5 juz untuk santri tingkat Wustha.</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">02 Des 2026</span>
                <h4 className="font-bold text-slate-800 text-xs mt-1.5">Batas Akhir Syahriah SPP</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Harap seluruh wali santri melunasi SPP bulan berjalan.</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-emerald-950 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="font-bold text-sm mb-3 text-emerald-400">Ringkasan Asrama Putra & Putri</h3>
            <div className="space-y-2 text-xs">
              {kamarList.map(kamar => (
                <div key={kamar.id} className="flex justify-between items-center py-1.5 border-b border-white/10">
                  <span className="text-slate-300">{kamar.namaKamar}</span>
                  <span className="font-bold bg-white/10 px-2 py-0.5 rounded-md">
                    {kamar.terisi} / {kamar.kapasitas} Bed
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setCurrentView('asrama')}
              className="mt-4 w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow-md"
            >
              Kelola Kamar Asrama
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
