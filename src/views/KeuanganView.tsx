import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TagihanSPP, TabunganSantri, MutasiTabungan } from '../types';
import { Wallet, Plus, Printer, Search, CheckCircle2, Clock, AlertTriangle, Send, X, CreditCard, ArrowRight } from 'lucide-react';

export const KeuanganView: React.FC = () => {
  const { tagihanList, tabunganList, mutasiList, updateTagihanStatus, generateMassalSPP, topUpTabungan, transaksiKantin, activeRole, santriList } = useApp();

  const [activeTab, setActiveTab] = useState<'SPP' | 'Tabungan'>('SPP');
  const [filterBulan, setFilterBulan] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [filterKelas, setFilterKelas] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [selectedTagihan, setSelectedTagihan] = useState<TagihanSPP | null>(null);
  const [bayarNominal, setBayarNominal] = useState(650000);
  const [bayarMetode, setBayarMetode] = useState<'Tunai' | 'Transfer Bank' | 'QRIS'>('Transfer Bank');

  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [receiptTagihan, setReceiptTagihan] = useState<TagihanSPP | null>(null);

  const [isMassalModalOpen, setIsMassalModalOpen] = useState(false);
  const [massalBulan, setMassalBulan] = useState('Desember 2026');
  const [massalNominal, setMassalNominal] = useState(650000);

  // Tabungan modals
  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);
  const [topUpSantriId, setTopUpSantriId] = useState(santriList[0]?.id || '');
  const [topUpNominal, setTopUpNominal] = useState(100000);
  const [topUpKeterangan, setTopUpKeterangan] = useState('Setoran tunai via wali santri');

  const [isKantinModalOpen, setIsKantinModalOpen] = useState(false);
  const [kantinSantriId, setKantinSantriId] = useState(santriList[0]?.id || '');
  const [kantinNominal, setKantinNominal] = useState(15000);
  const [kantinKeterangan, setKantinKeterangan] = useState('Belanja makanan ringan di Koperasi');

  const canManage = activeRole === 'Super Admin' || activeRole === 'Bendahara';

  // Filter tagihan
  const filteredTagihan = tagihanList.filter(t => {
    const matchBulan = filterBulan === 'Semua' || t.bulan === filterBulan;
    const matchStatus = filterStatus === 'Semua' || t.status === filterStatus;
    const matchKelas = filterKelas === 'Semua' || (t.kelas && t.kelas.includes(filterKelas));
    const matchSearch = t.namaSantri.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        t.nis.toLowerCase().includes(searchQuery.toLowerCase());
    return matchBulan && matchStatus && matchKelas && matchSearch;
  });

  const totalMasuk = tagihanList.filter(t => t.status === 'Lunas').reduce((acc, t) => acc + t.nominal, 0);
  const totalBelum = tagihanList.filter(t => t.status !== 'Lunas').reduce((acc, t) => acc + (t.nominal - t.terbayar), 0);

  const handlePaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTagihan) return;

    const isLunas = bayarNominal >= (selectedTagihan.nominal - selectedTagihan.terbayar);
    const newTerbayar = selectedTagihan.terbayar + Number(bayarNominal);
    const newStatus = isLunas ? 'Lunas' : 'Sebagian';

    await updateTagihanStatus(selectedTagihan.id, newStatus, newTerbayar, bayarMetode);
    setIsPayModalOpen(false);
    setSelectedTagihan(null);
  };

  const handleSendWA = (t: TagihanSPP) => {
    const santri = santriList.find(s => s.id === t.santriId);
    const noWa = santri ? santri.noWaWali : '081234567890';
    const message = `Assalamu'alaikum Wr. Wb. Yth. Wali Murid dari ${t.namaSantri} (${t.nis}). Mengingatkan pembayaran Syahriah & Asrama Pesantren Al-Ihsan bulan ${t.bulan} sebesar Rp ${t.nominal.toLocaleString('id-ID')} dengan status: ${t.status}. Pembayaran dapat ditransfer melalui BSI Rek. 7123456789 an. Yayasan Pesantren Al-Ihsan. Terima kasih.`;
    window.open(`https://wa.me/${noWa}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Modul Keuangan, SPP & Tabungan Cashless</h2>
          <p className="text-xs text-slate-500 mt-0.5">Pengelolaan syahriah bulanan, kuitansi resmi, pengingat WhatsApp, dan e-wallet kantin santri.</p>
        </div>

        {canManage && activeTab === 'SPP' && (
          <div className="flex gap-2">
            <button
              onClick={() => setIsMassalModalOpen(true)}
              className="inline-flex items-center justify-center space-x-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition"
            >
              <Plus className="w-4 h-4" />
              <span>Generate Tagihan Massal</span>
            </button>
          </div>
        )}

        {canManage && activeTab === 'Tabungan' && (
          <div className="flex gap-2">
            <button
              onClick={() => setIsTopUpModalOpen(true)}
              className="inline-flex items-center justify-center space-x-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition"
            >
              <Plus className="w-4 h-4" />
              <span>Top-Up Saldo</span>
            </button>
            <button
              onClick={() => setIsKantinModalOpen(true)}
              className="inline-flex items-center justify-center space-x-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition"
            >
              <CreditCard className="w-4 h-4" />
              <span>Simulasi Kantin</span>
            </button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-200/80 p-1 rounded-2xl max-w-md">
        <button
          onClick={() => setActiveTab('SPP')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
            activeTab === 'SPP' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Wallet className="w-4 h-4 text-emerald-700" />
          <span>Tagihan Syahriah (SPP)</span>
        </button>
        <button
          onClick={() => setActiveTab('Tabungan')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
            activeTab === 'Tabungan' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <CreditCard className="w-4 h-4 text-emerald-700" />
          <span>Tabungan & Kantin Digital</span>
        </button>
      </div>

      {/* SPP Section */}
      {activeTab === 'SPP' && (
        <div className="space-y-4">
          
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-lg">💰</div>
              <div>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Total Kas Masuk</p>
                <h4 className="text-xl font-black text-slate-800">Rp {totalMasuk.toLocaleString('id-ID')}</h4>
                <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">Dari tagihan lunas</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-lg">⏳</div>
              <div>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Belum Lunas</p>
                <h4 className="text-xl font-black text-slate-800">Rp {totalBelum.toLocaleString('id-ID')}</h4>
                <p className="text-[10px] text-amber-600 font-semibold mt-0.5">Sisa piutang berjalan</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-lg">📊</div>
              <div>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Persentase Pelunasan</p>
                <h4 className="text-xl font-black text-slate-800">
                  {tagihanList.length > 0 ? Math.round((tagihanList.filter(t => t.status === 'Lunas').length / tagihanList.length) * 100) : 0}%
                </h4>
                <p className="text-[10px] text-blue-600 font-semibold mt-0.5">Dari total {tagihanList.length} tagihan</p>
              </div>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Cari santri atau NIS..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden"
              />
            </div>
            <div>
              <select
                value={filterBulan}
                onChange={(e) => setFilterBulan(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700"
              >
                <option value="Semua">Semua Bulan</option>
                <option value="November 2026">November 2026</option>
                <option value="Desember 2026">Desember 2026</option>
              </select>
            </div>
            <div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700"
              >
                <option value="Semua">Semua Status</option>
                <option value="Lunas">Lunas</option>
                <option value="Sebagian">Sebagian</option>
                <option value="Belum Lunas">Belum Lunas</option>
              </select>
            </div>
            <div>
              <select
                value={filterKelas}
                onChange={(e) => setFilterKelas(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700"
              >
                <option value="Semua">Semua Kelas</option>
                <option value="Kelas 7">Kelas 7 SMP</option>
                <option value="Kelas 8">Kelas 8 SMP</option>
                <option value="Kelas 9">Kelas 9 SMP</option>
                <option value="Kelas 10">Kelas 10 SMA</option>
              </select>
            </div>
          </div>

          {/* Tagihan Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
                  <tr>
                    <th className="py-3.5 px-4">Santri</th>
                    <th className="py-3.5 px-4">Kelas</th>
                    <th className="py-3.5 px-4">Bulan</th>
                    <th className="py-3.5 px-4">Nominal</th>
                    <th className="py-3.5 px-4">Terbayar</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Aksi Bendahara & Wali</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredTagihan.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-500">
                        Tidak ada data tagihan yang sesuai.
                      </td>
                    </tr>
                  ) : (
                    filteredTagihan.map(t => (
                      <tr key={t.id} className="hover:bg-slate-50/80 transition">
                        <td className="py-3 px-4 font-bold text-slate-900">
                          {t.namaSantri}
                          <span className="block font-mono text-[10px] text-slate-400">NIS: {t.nis}</span>
                        </td>
                        <td className="py-3 px-4 text-slate-600">{t.kelas}</td>
                        <td className="py-3 px-4 font-semibold text-slate-800">{t.bulan}</td>
                        <td className="py-3 px-4 font-bold text-slate-900">Rp {t.nominal.toLocaleString('id-ID')}</td>
                        <td className="py-3 px-4 font-bold text-emerald-800">Rp {t.terbayar.toLocaleString('id-ID')}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            t.status === 'Lunas' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            t.status === 'Sebagian' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                            'bg-rose-50 text-rose-700 border border-rose-200'
                          }`}>
                            {t.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => handleSendWA(t)}
                              className="px-2.5 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-[11px] font-bold transition flex items-center space-x-1"
                              title="Kirim Pengingat WhatsApp"
                            >
                              <Send className="w-3 h-3" />
                              <span>WA</span>
                            </button>

                            {t.status === 'Lunas' && (
                              <button
                                onClick={() => {
                                  setReceiptTagihan(t);
                                  setIsReceiptModalOpen(true);
                                }}
                                className="px-2.5 py-1 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-[11px] font-bold transition flex items-center space-x-1"
                                title="Cetak Kuitansi Resmi"
                              >
                                <Printer className="w-3 h-3" />
                                <span>Kuitansi</span>
                              </button>
                            )}

                            {canManage && t.status !== 'Lunas' && (
                              <button
                                onClick={() => {
                                  setSelectedTagihan(t);
                                  setBayarNominal(t.nominal - t.terbayar);
                                  setIsPayModalOpen(true);
                                }}
                                className="px-3 py-1 bg-emerald-700 text-white rounded-lg text-[11px] font-bold hover:bg-emerald-800 transition shadow-xs"
                              >
                                Catat Pembayaran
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
        </div>
      )}

      {/* Tabungan & Kantin Digital Section */}
      {activeTab === 'Tabungan' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center">
              <CreditCard className="w-4 h-4 text-emerald-700 mr-2" />
              <span>Saldo Tabungan & Batas Jajan Santri</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
                  <tr>
                    <th className="py-3 px-4">Santri</th>
                    <th className="py-3 px-4">NIS</th>
                    <th className="py-3 px-4 text-right">Saldo Tabungan</th>
                    <th className="py-3 px-4 text-right">Batas Jajan Harian</th>
                    <th className="py-3 px-4 text-right">Pengeluaran Hari Ini</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {tabunganList.map(tb => (
                    <tr key={tb.santriId} className="hover:bg-slate-50/80 transition">
                      <td className="py-3 px-4 font-bold text-slate-900">{tb.namaSantri}</td>
                      <td className="py-3 px-4 font-mono text-slate-600">{tb.nis}</td>
                      <td className="py-3 px-4 text-right font-black text-emerald-800 text-sm">Rp {tb.saldo.toLocaleString('id-ID')}</td>
                      <td className="py-3 px-4 text-right text-slate-700">Rp {tb.batasJajanHarian.toLocaleString('id-ID')}</td>
                      <td className="py-3 px-4 text-right font-semibold text-amber-700">Rp {tb.pengeluaranHariIni.toLocaleString('id-ID')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center">
              <Wallet className="w-4 h-4 text-emerald-700 mr-2" />
              <span>Riwayat Mutasi Saldo & Transaksi Kantin</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
                  <tr>
                    <th className="py-3 px-4">Tanggal</th>
                    <th className="py-3 px-4">Santri</th>
                    <th className="py-3 px-4">Jenis Mutasi</th>
                    <th className="py-3 px-4 text-right">Nominal</th>
                    <th className="py-3 px-4">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {mutasiList.map(m => (
                    <tr key={m.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3 px-4 text-slate-600">{m.tanggal}</td>
                      <td className="py-3 px-4 font-bold text-slate-900">{m.namaSantri}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                          m.jenis.includes('Top-Up') ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}>
                          {m.jenis}
                        </span>
                      </td>
                      <td className={`py-3 px-4 text-right font-bold ${m.jenis.includes('Top-Up') ? 'text-emerald-700' : 'text-rose-600'}`}>
                        {m.jenis.includes('Top-Up') ? `+Rp ${m.nominal.toLocaleString('id-ID')}` : `-Rp ${m.nominal.toLocaleString('id-ID')}`}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{m.keterangan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modal Catat Pembayaran SPP */}
      {isPayModalOpen && selectedTagihan && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-base font-bold text-slate-900">Catat Pembayaran Syahriah</h3>
              <button onClick={() => setIsPayModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePaySubmit} className="space-y-4">
              <div className="bg-slate-50 p-3 rounded-xl text-xs space-y-1">
                <p>Santri: <strong className="text-slate-900">{selectedTagihan.namaSantri}</strong></p>
                <p>Bulan: <strong className="text-slate-900">{selectedTagihan.bulan}</strong></p>
                <p>Total Tagihan: <strong className="text-slate-900">Rp {selectedTagihan.nominal.toLocaleString('id-ID')}</strong></p>
                <p>Sudah Terbayar: <strong className="text-emerald-700">Rp {selectedTagihan.terbayar.toLocaleString('id-ID')}</strong></p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nominal Pembayaran Sekarang</label>
                <input
                  type="number"
                  required
                  value={bayarNominal}
                  onChange={(e) => setBayarNominal(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Metode Pembayaran</label>
                <select
                  value={bayarMetode}
                  onChange={(e) => setBayarMetode(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                >
                  <option value="Transfer Bank">Transfer Bank Syariah</option>
                  <option value="Tunai">Tunai / Cash</option>
                  <option value="QRIS">QRIS / e-Wallet</option>
                </select>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsPayModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 shadow-md"
                >
                  Simpan Pembayaran
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Cetak Kuitansi */}
      {isReceiptModalOpen && receiptTagihan && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-8 shadow-2xl border border-slate-200 my-8">
            <div className="text-center pb-6 border-b-2 border-slate-800 mb-6">
              <h2 className="text-lg font-black uppercase tracking-wider text-slate-900">Pondok Pesantren Modern Al-Ihsan</h2>
              <p className="text-xs text-slate-600 font-bold uppercase mt-1">KUITANSI PEMBAYARAN SYAHRIAH & ASRAMA</p>
              <p className="text-[11px] text-slate-500 font-mono mt-0.5">No. Ref: INV / {receiptTagihan.id} / 2026</p>
            </div>

            <div className="space-y-3 text-xs text-slate-800 mb-8 bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-slate-500">Telah diterima dari:</span>
                  <p className="font-bold text-sm">{receiptTagihan.namaSantri} ({receiptTagihan.nis})</p>
                </div>
                <div>
                  <span className="text-slate-500">Kelas:</span>
                  <p className="font-bold">{receiptTagihan.kelas}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <span className="text-slate-500">Untuk Pembayaran:</span>
                <p className="font-bold text-slate-900">{receiptTagihan.keterangan || `Syahriah Bulan ${receiptTagihan.bulan}`}</p>
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-between items-center bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                <span className="font-bold text-emerald-900">Jumlah Terbayar:</span>
                <span className="font-black text-emerald-900 text-base">Rp {receiptTagihan.nominal.toLocaleString('id-ID')}</span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <span className="text-slate-500">Metode:</span>
                  <p className="font-bold">{receiptTagihan.metode || 'Transfer Bank'}</p>
                </div>
                <div>
                  <span className="text-slate-500">Tanggal:</span>
                  <p className="font-bold">{receiptTagihan.tanggalBayar || '2026-11-26'}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-6 border-t border-slate-200 text-xs text-slate-700">
              <div className="text-center">
                <p>Penyetor / Wali Santri</p>
                <div className="h-14"></div>
                <p className="font-bold underline">H. Wali Santri</p>
              </div>
              <div className="text-center">
                <p>Bandung, 26 November 2026</p>
                <p className="font-bold">Bendahara Pesantren</p>
                <div className="h-14"></div>
                <p className="font-bold underline">Ustadz Zaky, S.E.</p>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-8 pt-4 border-t border-slate-100 print:hidden">
              <button
                onClick={() => setIsReceiptModalOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Tutup
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 shadow-md flex items-center space-x-2"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak Kuitansi Resmi</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Generate Massal */}
      {isMassalModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-2">Generate Tagihan Bulanan Massal</h3>
            <p className="text-xs text-slate-600 mb-4">Buat tagihan syahriah baru untuk seluruh santri aktif dalam 1 klik.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Bulan Tagihan</label>
                <input
                  type="text"
                  value={massalBulan}
                  onChange={(e) => setMassalBulan(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nominal (Rp)</label>
                <input
                  type="number"
                  value={massalNominal}
                  onChange={(e) => setMassalNominal(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-6 border-t border-slate-100 mt-6">
              <button
                onClick={() => setIsMassalModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Batal
              </button>
              <button
                onClick={async () => {
                  await generateMassalSPP(massalBulan, massalNominal);
                  setIsMassalModalOpen(false);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 shadow-md"
              >
                Generate Sekarang
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Top-Up Saldo */}
      {isTopUpModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-2">Top-Up Saldo Tabungan Santri</h3>
            <p className="text-xs text-slate-600 mb-4">Setoran uang saku digital dari wali santri.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pilih Santri</label>
                <select
                  value={topUpSantriId}
                  onChange={(e) => setTopUpSantriId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                >
                  {santriList.map(s => (
                    <option key={s.id} value={s.id}>{s.namaLengkap} ({s.nis})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nominal Top-Up (Rp)</label>
                <input
                  type="number"
                  value={topUpNominal}
                  onChange={(e) => setTopUpNominal(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Keterangan</label>
                <input
                  type="text"
                  value={topUpKeterangan}
                  onChange={(e) => setTopUpKeterangan(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-6 border-t border-slate-100 mt-6">
              <button
                onClick={() => setIsTopUpModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Batal
              </button>
              <button
                onClick={async () => {
                  await topUpTabungan(topUpSantriId, topUpNominal, topUpKeterangan);
                  setIsTopUpModalOpen(false);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 shadow-md"
              >
                Proses Top-Up
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Simulasi Kantin */}
      {isKantinModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-2">Simulasi Belanja Kantin / Koperasi</h3>
            <p className="text-xs text-slate-600 mb-4">Sistem cashless otomatis memeriksa saldo dan batas jajan harian.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pilih Santri Pembeli</label>
                <select
                  value={kantinSantriId}
                  onChange={(e) => setKantinSantriId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                >
                  {tabunganList.map(tb => (
                    <option key={tb.santriId} value={tb.santriId}>
                      {tb.namaSantri} (Saldo: Rp {tb.saldo.toLocaleString('id-ID')})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nominal Belanja (Rp)</label>
                <input
                  type="number"
                  value={kantinNominal}
                  onChange={(e) => setKantinNominal(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Item Belanja</label>
                <input
                  type="text"
                  value={kantinKeterangan}
                  onChange={(e) => setKantinKeterangan(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-6 border-t border-slate-100 mt-6">
              <button
                onClick={() => setIsKantinModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Tutup
              </button>
              <button
                onClick={async () => {
                  const res = await transaksiKantin(kantinSantriId, kantinNominal, kantinKeterangan);
                  alert(res.message);
                  if (res.success) setIsKantinModalOpen(false);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white hover:bg-amber-700 shadow-md"
              >
                Bayar dengan Saldo Kantin
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
