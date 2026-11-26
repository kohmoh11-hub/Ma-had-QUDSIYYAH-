import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ArrowLeft, 
  Phone, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  BookOpen, 
  Wallet, 
  FileText, 
  Award,
  CheckCircle2,
  AlertCircle,
  Users,
  ShieldAlert,
  CreditCard
} from 'lucide-react';

export const SantriDetailView: React.FC = () => {
  const { santriList, selectedSantriId, setSelectedSantriId, tagihanList, perizinanList, nilaiList, tahfidzList, disiplinList, tabunganList, mutasiList } = useApp();
  const [activeTab, setActiveTab] = useState<'profil' | 'akademikTahfidz' | 'kepengasuhan' | 'keuangan'>('profil');

  const santri = santriList.find(s => s.id === selectedSantriId);

  if (!santri) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
        <h3 className="text-base font-bold text-slate-800 mb-2">Santri Tidak Ditemukan</h3>
        <p className="text-xs text-slate-500 mb-4">Silakan kembali ke daftar santri untuk memilih santri.</p>
        <button
          onClick={() => setSelectedSantriId(null)}
          className="px-4 py-2 bg-emerald-700 text-white rounded-xl text-xs font-bold hover:bg-emerald-800 transition"
        >
          Kembali ke Daftar Santri
        </button>
      </div>
    );
  }

  const santriTagihan = tagihanList.filter(t => t.santriId === santri.id);
  const santriIzin = perizinanList.filter(p => p.santriId === santri.id);
  const santriNilai = nilaiList.filter(n => n.santriId === santri.id);
  const santriTahfidz = tahfidzList.filter(t => t.santriId === santri.id);
  const santriDisiplin = disiplinList.filter(d => d.santriId === santri.id);
  const santriTabungan = tabunganList.find(tb => tb.santriId === santri.id);
  const santriMutasi = mutasiList.filter(m => m.santriId === santri.id);

  return (
    <div className="space-y-6">
      
      {/* Top Header Back Button */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setSelectedSantriId(null)}
          className="inline-flex items-center space-x-2 text-xs font-bold text-slate-600 hover:text-emerald-700 bg-white border border-slate-200 px-3 py-2 rounded-xl shadow-xs transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Santri</span>
        </button>

        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
          santri.status === 'Aktif' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
          santri.status === 'Cuti' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
          'bg-slate-100 text-slate-600 border border-slate-200'
        }`}>
          Status: {santri.status}
        </span>
      </div>

      {/* Profile Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
          <img 
            src={santri.fotoUrl} 
            alt={santri.namaLengkap} 
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-white shadow-lg"
          />
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
              <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-lg">
                NIS: {santri.nis}
              </span>
              <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-lg">
                {santri.kelasFormal}
              </span>
              <span className="text-xs font-semibold bg-amber-50 text-amber-800 px-2.5 py-0.5 rounded-lg border border-amber-200">
                Kamar: {santri.namaKamar}
              </span>
            </div>

            <h2 className="text-2xl font-black text-slate-900 mt-1">{santri.namaLengkap}</h2>
            <p className="text-xs text-slate-500 font-medium">Panggilan: <strong className="text-slate-700">{santri.panggilan}</strong> • Masuk: {santri.tanggalMasuk}</p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs pt-4 border-t border-slate-100">
              <div className="flex items-center space-x-2 text-slate-600">
                <Users className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Wali: <strong>{santri.namaWali}</strong></span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>WA: <a href={`https://wa.me/${santri.noWaWali}`} target="_blank" rel="noreferrer" className="text-emerald-700 font-bold hover:underline">{santri.noWaWali}</a></span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="truncate">Alamat: {santri.alamat}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs navigation for Santri Detail */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveTab('profil')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'profil' ? 'bg-emerald-700 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
        >
          Biodata & Asrama
        </button>
        <button
          onClick={() => setActiveTab('akademikTahfidz')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'akademikTahfidz' ? 'bg-emerald-700 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
        >
          Akademik & Tahfidz ({santri.hafalanJuz} Juz)
        </button>
        <button
          onClick={() => setActiveTab('kepengasuhan')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'kepengasuhan' ? 'bg-emerald-700 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
        >
          Kepengasuhan & Izin (Poin: {santri.poinDisiplin})
        </button>
        <button
          onClick={() => setActiveTab('keuangan')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'keuangan' ? 'bg-emerald-700 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
        >
          Keuangan & Tabungan
        </button>
      </div>

      {/* Tab 1: Biodata & Asrama */}
      {activeTab === 'profil' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-lg">📖</div>
            <div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Hafalan Al-Quran</p>
              <h4 className="text-xl font-black text-slate-800">{santri.hafalanJuz} <span className="text-xs font-normal text-slate-500">Juz Mutqin</span></h4>
              <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">Kelas Diniyah: {santri.kelasDiniyah}</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-lg">⭐</div>
            <div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Poin Disiplin</p>
              <h4 className="text-xl font-black text-slate-800">{santri.poinDisiplin} <span className="text-xs font-normal text-slate-500">/ 100</span></h4>
              <p className="text-[10px] text-amber-700 font-semibold mt-0.5">Kondisi: Sangat Baik</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-lg">🏥</div>
            <div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Catatan Kesehatan</p>
              <h4 className="text-xs font-bold text-slate-800 mt-1 line-clamp-2">{santri.catatanKesehatan}</h4>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Akademik & Tahfidz */}
      {activeTab === 'akademikTahfidz' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center">
              <Award className="w-4 h-4 text-emerald-700 mr-2" />
              <span>Progres Tahfidz Al-Quran ({santri.hafalanJuz} Juz Mutqin)</span>
            </h3>
            <div className="space-y-3">
              {santriTahfidz.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">Belum ada log setoran tahfidz untuk santri ini.</p>
              ) : (
                santriTahfidz.map(item => (
                  <div key={item.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900">{item.suratAyat}</span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">Juz {item.juz}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{item.jenis} • {item.tanggal} (Ustadz: {item.ustadz})</p>
                    </div>
                    <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold rounded-lg text-xs">
                      {item.predikat}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center">
              <BookOpen className="w-4 h-4 text-emerald-700 mr-2" />
              <span>Rekapitulasi Nilai & Akademik</span>
            </h3>
            <div className="space-y-3">
              {santriNilai.length === 0 ? (
                <div className="p-4 bg-slate-50 rounded-xl text-center text-xs text-slate-500">
                  Belum ada data nilai akademik.
                </div>
              ) : (
                santriNilai.map(nil => (
                  <div key={nil.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-slate-800">{nil.mataPelajaran} <span className="text-[10px] text-slate-500 font-normal">({nil.kurikulum})</span></span>
                      <p className="text-[11px] text-slate-500">Tugas: {nil.nilaiTugas} | UTS: {nil.nilaiUts} | UAS: {nil.nilaiUas}</p>
                    </div>
                    <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-bold rounded-lg text-xs">
                      {nil.predikat}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Kepengasuhan & Izin */}
      {activeTab === 'kepengasuhan' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center">
              <FileText className="w-4 h-4 text-emerald-700 mr-2" />
              <span>Riwayat Perizinan Keluar / Pulang</span>
            </h3>
            <div className="space-y-3">
              {santriIzin.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">Belum ada riwayat perizinan.</p>
              ) : (
                santriIzin.map(izin => (
                  <div key={izin.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-3">
                    <div>
                      <span className="font-bold text-slate-800">{izin.jenisIzin} - {izin.keperluan}</span>
                      <p className="text-[11px] text-slate-500 mt-0.5">Keluar: {izin.tanggalMulai} • Kembali: {izin.tanggalKembali}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      izin.status === 'Disetujui' || izin.status === 'Sudah Kembali' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {izin.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center">
              <ShieldAlert className="w-4 h-4 text-emerald-700 mr-2" />
              <span>Catatan Kedisiplinan & Poin Ta'zir (Akumulasi: {santri.poinDisiplin} / 100)</span>
            </h3>
            <div className="space-y-3">
              {santriDisiplin.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">Belum ada catatan pelanggaran atau prestasi.</p>
              ) : (
                santriDisiplin.map(dsp => (
                  <div key={dsp.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900">{dsp.kategori}</span>
                        <span className={`font-bold ${dsp.poin > 0 ? 'text-emerald-700' : 'text-rose-600'}`}>({dsp.poin > 0 ? `+${dsp.poin}` : dsp.poin})</span>
                      </div>
                      <p className="text-[11px] text-slate-700 mt-1">{dsp.deskripsi}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Pembinaan: {dsp.bentukPembinaan} • {dsp.tanggal}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Keuangan & Tabungan */}
      {activeTab === 'keuangan' && (
        <div className="space-y-6">
          
          {/* Tabungan Card Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-lg">💳</div>
              <div>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Saldo Tabungan Kantin</p>
                <h4 className="text-xl font-black text-emerald-800">Rp {santriTabungan ? santriTabungan.saldo.toLocaleString('id-ID') : 0}</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Batas harian: Rp {santriTabungan ? santriTabungan.batasJajanHarian.toLocaleString('id-ID') : 0}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-lg">🍔</div>
              <div>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Pengeluaran Hari Ini</p>
                <h4 className="text-xl font-black text-amber-700">Rp {santriTabungan ? santriTabungan.pengeluaranHariIni.toLocaleString('id-ID') : 0}</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Cashless Koperasi Pesantren</p>
              </div>
            </div>
          </div>

          {/* SPP Invoice History */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center">
              <Wallet className="w-4 h-4 text-emerald-700 mr-2" />
              <span>Riwayat Tagihan Syahriah & SPP</span>
            </h3>
            <div className="space-y-3">
              {santriTagihan.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">Belum ada data tagihan.</p>
              ) : (
                santriTagihan.map(tagihan => (
                  <div key={tagihan.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-slate-800">{tagihan.bulan}</span>
                      <p className="text-[11px] text-slate-500">Tagihan: Rp {tagihan.nominal.toLocaleString('id-ID')} • Terbayar: Rp {tagihan.terbayar.toLocaleString('id-ID')}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      tagihan.status === 'Lunas' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      tagihan.status === 'Sebagian' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                      'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}>
                      {tagihan.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Mutasi Tabungan History */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center">
              <CreditCard className="w-4 h-4 text-emerald-700 mr-2" />
              <span>Mutasi Tabungan & Belanja</span>
            </h3>
            <div className="space-y-3">
              {santriMutasi.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">Belum ada mutasi tabungan.</p>
              ) : (
                santriMutasi.map(mut => (
                  <div key={mut.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-slate-800">{mut.jenis}</span>
                      <p className="text-[11px] text-slate-500">{mut.keterangan} • {mut.tanggal}</p>
                    </div>
                    <span className={`font-bold ${mut.jenis.includes('Top-Up') ? 'text-emerald-700' : 'text-rose-600'}`}>
                      {mut.jenis.includes('Top-Up') ? `+Rp ${mut.nominal.toLocaleString('id-ID')}` : `-Rp ${mut.nominal.toLocaleString('id-ID')}`}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
