import React, { createContext, useContext, useState, useEffect } from 'react';
import { Role, Santri, KamarAsrama, TagihanSPP, Perizinan, NilaiSantri, TahfidzLog, KitabKhataman, DisiplinLog, TabunganSantri, MutasiTabungan } from '../types';
import { initialSantri, initialKamar, initialTagihanSPP, initialPerizinan, initialNilai, initialTahfidz, initialKitab, initialDisiplin, initialTabungan, initialMutasiTabungan } from '../data/initialData';
import { supabase } from '../lib/supabase';
import { Session, User } from '@supabase/supabase-js';

export type UserRole = 'admin' | 'ustadz' | 'musyrif' | 'bendahara' | 'wali_santri';

interface UserProfile {
  id: string;
  nama_lengkap: string;
  role: UserRole;
  email: string;
}

interface AppContextType {
  session: Session | null;
  user: User | null;
  userProfile: UserProfile | null;
  activeRole: Role;
  setActiveRole: (role: Role) => void;
  login: (email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  
  tahunAjaran: string;
  setTahunAjaran: (ta: string) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  santriList: Santri[];
  kamarList: KamarAsrama[];
  tagihanList: TagihanSPP[];
  tabunganList: TabunganSantri[];
  mutasiList: MutasiTabungan[];
  perizinanList: Perizinan[];
  nilaiList: NilaiSantri[];
  tahfidzList: TahfidzLog[];
  kitabList: KitabKhataman[];
  disiplinList: DisiplinLog[];
  selectedSantriId: string | null;
  setSelectedSantriId: (id: string | null) => void;
  isLoading: boolean;
  toastMessage: string | null;
  setToastMessage: (msg: string | null) => void;
  
  // Actions
  addSantri: (santri: Omit<Santri, 'id'>) => Promise<void>;
  updateSantri: (id: string, santri: Partial<Santri>) => Promise<void>;
  deleteSantri: (id: string) => Promise<void>;
  
  updateTagihanStatus: (id: string, status: TagihanSPP['status'], terbayar: number, metode?: TagihanSPP['metode']) => Promise<void>;
  generateMassalSPP: (bulan: string, nominal: number) => Promise<void>;
  
  topUpTabungan: (santriId: string, nominal: number, keterangan: string) => Promise<void>;
  transaksiKantin: (santriId: string, nominal: number, keterangan: string) => Promise<{ success: boolean; message: string }>;

  addPerizinan: (perizinan: Omit<Perizinan, 'id' | 'status'>) => Promise<void>;
  updatePerizinanStatus: (id: string, status: Perizinan['status']) => Promise<void>;
  deletePerizinan: (id: string) => Promise<void>;

  addDisiplin: (disiplin: Omit<DisiplinLog, 'id'>) => Promise<void>;
  deleteDisiplin: (id: string) => Promise<void>;

  addNilai: (nilai: Omit<NilaiSantri, 'id' | 'nilaiAkhir' | 'predikat'>) => Promise<void>;
  deleteNilai: (id: string) => Promise<void>;
  addTahfidz: (tahfidz: Omit<TahfidzLog, 'id'>) => Promise<void>;
  deleteTahfidz: (id: string) => Promise<void>;
  updateKitabProgress: (id: string, halamanSelesai: number) => Promise<void>;

  seedDummyData: () => Promise<void>;
  resetToDefault: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  const activeRole: Role = userProfile?.role === 'admin' ? 'Super Admin' :
                          userProfile?.role === 'ustadz' ? 'Ustadz/Pengajar' :
                          userProfile?.role === 'musyrif' ? 'Musyrif' :
                          userProfile?.role === 'bendahara' ? 'Bendahara' : 'Wali Santri';

  const setActiveRole = (_role: Role) => {};

  const [tahunAjaran, setTahunAjaran] = useState<string>('2026/2027 - Ganjil');
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [selectedSantriId, setSelectedSantriId] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const [santriList, setSantriList] = useState<Santri[]>(initialSantri);
  const [kamarList, setKamarList] = useState<KamarAsrama[]>(initialKamar);
  const [tagihanList, setTagihanList] = useState<TagihanSPP[]>(initialTagihanSPP);
  const [tabunganList, setTabunganList] = useState<TabunganSantri[]>(initialTabungan);
  const [mutasiList, setMutasiList] = useState<MutasiTabungan[]>(initialMutasiTabungan);
  const [perizinanList, setPerizinanList] = useState<Perizinan[]>(initialPerizinan);
  const [nilaiList, setNilaiList] = useState<NilaiSantri[]>(initialNilai);
  const [tahfidzList, setTahfidzList] = useState<TahfidzLog[]>(initialTahfidz);
  const [kitabList, setKitabList] = useState<KitabKhataman[]>(initialKitab);
  const [disiplinList, setDisiplinList] = useState<DisiplinLog[]>(initialDisiplin);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchOrCreateProfile(session.user);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchOrCreateProfile(session.user);
      } else {
        setUserProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchOrCreateProfile = async (authUser: User) => {
    try {
      let { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();

      if (!profile) {
        const newProfile = {
          id: authUser.id,
          email: authUser.email,
          nama_lengkap: authUser.email?.split('@')[0] || 'Administrator',
          role: 'admin' as UserRole
        };
        const { data: created } = await supabase.from('profiles').upsert(newProfile).select().single();
        setUserProfile(created || newProfile);
      } else {
        setUserProfile(profile);
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
      setUserProfile({
        id: authUser.id,
        email: authUser.email || '',
        nama_lengkap: 'Administrator',
        role: 'admin'
      });
    }
  };

  const login = async (email: string, pass: string): Promise<{ success: boolean; message?: string }> => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass });
      if (error) throw error;
      if (data.session) {
        setSession(data.session);
        setUser(data.session.user);
        await fetchOrCreateProfile(data.session.user);
        showToast('Login berhasil! Selamat datang.');
        return { success: true };
      }
      return { success: false, message: 'Gagal membuat sesi login.' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Email atau password salah.' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await supabase.auth.signOut();
      setSession(null);
      setUser(null);
      setUserProfile(null);
      showToast('Berhasil keluar dari sistem.');
    } catch (err: any) {
      showToast('Gagal logout: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (session) {
      fetchAllData();
    }
  }, [session]);

  const fetchAllData = async () => {
    setIsLoading(true);
    try {
      const { data: santriData } = await supabase.from('santri').select('*');
      if (santriData && santriData.length > 0) {
        const formattedSantri: Santri[] = santriData.map((s: any) => ({
          id: s.id,
          nis: s.nis,
          namaLengkap: s.nama_lengkap,
          panggilan: s.panggilan,
          jenisKelamin: s.jenis_kelamin,
          tempatLahir: s.tempat_lahir,
          tanggalLahir: s.tanggal_lahir,
          namaWali: s.nama_wali,
          noWaWali: s.no_wa_wali,
          alamat: s.alamat,
          kelasFormal: s.kelas_formal,
          kelasDiniyah: s.kelas_diniyah,
          kamarId: s.kamar_id,
          namaKamar: s.nama_kamar,
          status: s.status,
          fotoUrl: s.foto_url,
          tanggalMasuk: s.tanggal_masuk,
          poinDisiplin: s.poin_disiplin ?? 100,
          catatanKesehatan: s.catatan_kesehatan,
          hafalanJuz: s.hafalan_juz ?? 1,
          sppStatusBulanIni: s.spp_status_bulan_ini ?? 'Belum Lunas'
        }));
        setSantriList(formattedSantri);

        const formattedTabungan: TabunganSantri[] = santriData.map((s: any) => ({
          santriId: s.id,
          namaSantri: s.nama_lengkap,
          nis: s.nis,
          saldo: s.saldo_tabungan ?? 100000,
          batasJajanHarian: s.batas_jajan_harian ?? 25000,
          pengeluaranHariIni: s.pengeluaran_hari_ini ?? 0
        }));
        setTabunganList(formattedTabungan);
      }

      const { data: tagihanData } = await supabase.from('tagihan_spp').select('*');
      if (tagihanData && tagihanData.length > 0) {
        setTagihanList(tagihanData.map((t: any) => ({
          id: t.id,
          santriId: t.santri_id,
          namaSantri: t.nama_santri,
          nis: t.nis,
          kelas: t.kelas,
          bulan: t.bulan,
          nominal: t.nominal,
          terbayar: t.terbayar ?? 0,
          status: t.status,
          tanggalBayar: t.tanggal_bayar,
          metode: t.metode,
          keterangan: t.keterangan
        })));
      }

      const { data: nilaiData } = await supabase.from('nilai_akademik').select('*');
      if (nilaiData && nilaiData.length > 0) {
        setNilaiList(nilaiData.map((n: any) => ({
          id: n.id,
          santriId: n.santri_id,
          namaSantri: n.nama_santri,
          nis: n.nis,
          kurikulum: n.kurikulum,
          mataPelajaran: n.mata_pelajaran,
          nilaiTugas: n.nilai_tugas,
          nilaiUts: n.nilai_uts,
          nilaiUas: n.nilai_uas,
          nilaiAkhir: n.nilai_akhir,
          predikat: n.predikat,
          catatan: n.catatan
        })));
      }

      const { data: tahfidzData } = await supabase.from('tahfidz_setoran').select('*');
      if (tahfidzData && tahfidzData.length > 0) {
        setTahfidzList(tahfidzData.map((t: any) => ({
          id: t.id,
          santriId: t.santri_id,
          namaSantri: t.nama_santri,
          jenis: t.jenis,
          suratAyat: t.surat_ayat,
          juz: t.juz,
          predikat: t.predikat,
          tanggal: t.tanggal,
          ustadz: t.ustadz,
          catatan: t.catatan
        })));
      }

      const { data: izinData } = await supabase.from('perizinan_santri').select('*');
      if (izinData && izinData.length > 0) {
        setPerizinanList(izinData.map((p: any) => ({
          id: p.id,
          santriId: p.santri_id,
          namaSantri: p.nama_santri,
          nis: p.nis,
          kamar: p.kamar,
          jenisIzin: p.jenis_izin,
          keperluan: p.keperluan,
          tanggalMulai: p.tanggal_mulai,
          tanggalKembali: p.tanggal_kembali,
          status: p.status,
          izinOleh: p.izin_oleh
        })));
      }

      const { data: dspData } = await supabase.from('poin_kedisiplinan').select('*');
      if (dspData && dspData.length > 0) {
        setDisiplinList(dspData.map((d: any) => ({
          id: d.id,
          santriId: d.santri_id,
          namaSantri: d.nama_santri,
          nis: d.nis,
          kategori: d.kategori,
          deskripsi: d.deskripsi,
          poin: d.poin,
          bentukPembinaan: d.bentuk_pembinaan,
          tanggal: d.tanggal,
          pencatat: d.pencatat
        })));
      }

      const { data: mutData } = await supabase.from('mutasi_tabungan').select('*');
      if (mutData && mutData.length > 0) {
        setMutasiList(mutData.map((m: any) => ({
          id: m.id,
          santriId: m.santri_id,
          namaSantri: m.nama_santri,
          jenis: m.jenis,
          nominal: m.nominal,
          tanggal: m.tanggal,
          keterangan: m.keterangan
        })));
      }

    } catch (err) {
      console.error('Error fetching from Supabase:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const seedDummyData = async () => {
    setIsLoading(true);
    try {
      for (const s of initialSantri) {
        await supabase.from('santri').upsert({
          id: s.id,
          nis: s.nis,
          nama_lengkap: s.namaLengkap,
          panggilan: s.panggilan,
          jenis_kelamin: s.jenisKelamin,
          tempat_lahir: s.tempatLahir,
          tanggal_lahir: s.tanggalLahir,
          nama_wali: s.namaWali,
          no_wa_wali: s.noWaWali,
          alamat: s.alamat,
          kelas_formal: s.kelasFormal,
          kelas_diniyah: s.kelasDiniyah,
          kamar_id: s.kamarId,
          nama_kamar: s.namaKamar,
          status: s.status,
          foto_url: s.fotoUrl,
          tanggal_masuk: s.tanggalMasuk,
          poin_disiplin: s.poinDisiplin,
          catatan_kesehatan: s.catatanKesehatan,
          hafalan_juz: s.hafalanJuz,
          spp_status_bulan_ini: s.sppStatusBulanIni,
          saldo_tabungan: 200000,
          batas_jajan_harian: 25000,
          pengeluaran_hari_ini: 0
        });
      }

      for (const t of initialTagihanSPP) {
        await supabase.from('tagihan_spp').upsert({
          id: t.id,
          santri_id: t.santriId,
          nama_santri: t.namaSantri,
          nis: t.nis,
          kelas: t.kelas,
          bulan: t.bulan,
          nominal: t.nominal,
          terbayar: t.terbayar,
          status: t.status,
          tanggal_bayar: t.tanggalBayar,
          metode: t.metode,
          keterangan: t.keterangan
        });
      }

      showToast('Data awal berhasil dimasukkan ke Supabase!');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal melakukan seeding data: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addSantri = async (newSantriData: Omit<Santri, 'id'>) => {
    setIsLoading(true);
    try {
      const newId = `santri-${Date.now()}`;
      const payload = {
        id: newId,
        nis: newSantriData.nis,
        nama_lengkap: newSantriData.namaLengkap,
        panggilan: newSantriData.panggilan,
        jenis_kelamin: newSantriData.jenisKelamin,
        tempat_lahir: newSantriData.tempatLahir,
        tanggal_lahir: newSantriData.tanggalLahir,
        nama_wali: newSantriData.namaWali,
        no_wa_wali: newSantriData.noWaWali,
        alamat: newSantriData.alamat,
        kelas_formal: newSantriData.kelasFormal,
        kelas_diniyah: newSantriData.kelasDiniyah,
        kamar_id: newSantriData.kamarId,
        nama_kamar: newSantriData.namaKamar,
        status: newSantriData.status,
        foto_url: newSantriData.fotoUrl,
        tanggal_masuk: newSantriData.tanggalMasuk,
        poin_disiplin: newSantriData.poinDisiplin,
        catatan_kesehatan: newSantriData.catatanKesehatan,
        hafalan_juz: newSantriData.hafalanJuz,
        spp_status_bulan_ini: newSantriData.sppStatusBulanIni,
        saldo_tabungan: 150000,
        batas_jajan_harian: 25000,
        pengeluaran_hari_ini: 0
      };

      const { error } = await supabase.from('santri').insert(payload);
      if (error) throw error;

      showToast('Santri baru berhasil ditambahkan.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal menambah santri: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const updateSantri = async (id: string, updatedData: Partial<Santri>) => {
    setIsLoading(true);
    try {
      const dbPayload: any = {};
      if (updatedData.nis !== undefined) dbPayload.nis = updatedData.nis;
      if (updatedData.namaLengkap !== undefined) dbPayload.nama_lengkap = updatedData.namaLengkap;
      if (updatedData.panggilan !== undefined) dbPayload.panggilan = updatedData.panggilan;
      if (updatedData.jenisKelamin !== undefined) dbPayload.jenis_kelamin = updatedData.jenisKelamin;
      if (updatedData.namaWali !== undefined) dbPayload.nama_wali = updatedData.namaWali;
      if (updatedData.noWaWali !== undefined) dbPayload.no_wa_wali = updatedData.noWaWali;
      if (updatedData.alamat !== undefined) dbPayload.alamat = updatedData.alamat;
      if (updatedData.kelasFormal !== undefined) dbPayload.kelas_formal = updatedData.kelasFormal;
      if (updatedData.kelasDiniyah !== undefined) dbPayload.kelas_diniyah = updatedData.kelasDiniyah;
      if (updatedData.namaKamar !== undefined) dbPayload.nama_kamar = updatedData.namaKamar;
      if (updatedData.status !== undefined) dbPayload.status = updatedData.status;
      if (updatedData.poinDisiplin !== undefined) dbPayload.poin_disiplin = updatedData.poinDisiplin;

      const { error } = await supabase.from('santri').update(dbPayload).eq('id', id);
      if (error) throw error;

      showToast('Data santri berhasil diperbarui.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal memperbarui santri: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteSantri = async (id: string) => {
    setIsLoading(true);
    try {
      await supabase.from('tagihan_spp').delete().eq('santri_id', id);
      await supabase.from('perizinan_santri').delete().eq('santri_id', id);
      await supabase.from('nilai_akademik').delete().eq('santri_id', id);
      await supabase.from('tahfidz_setoran').delete().eq('santri_id', id);
      await supabase.from('poin_kedisiplinan').delete().eq('santri_id', id);
      await supabase.from('mutasi_tabungan').delete().eq('santri_id', id);

      const { error } = await supabase.from('santri').delete().eq('id', id);
      if (error) throw error;

      showToast('Santri berhasil dihapus.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal menghapus santri: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const updateTagihanStatus = async (id: string, status: TagihanSPP['status'], terbayar: number, metode?: TagihanSPP['metode']) => {
    setIsLoading(true);
    try {
      const tanggalBayar = status === 'Lunas' || status === 'Sebagian' ? new Date().toISOString().split('T')[0] : null;
      const { error } = await supabase.from('tagihan_spp').update({
        status,
        terbayar,
        tanggal_bayar: tanggalBayar,
        metode: metode || 'Transfer Bank'
      }).eq('id', id);

      if (error) throw error;

      const target = tagihanList.find(t => t.id === id);
      if (target) {
        await supabase.from('santri').update({ spp_status_bulan_ini: status }).eq('id', target.santriId);
      }

      showToast('Status pembayaran berhasil dicatat.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal update tagihan: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const generateMassalSPP = async (bulan: string, nominal: number) => {
    setIsLoading(true);
    try {
      for (const s of santriList.filter(x => x.status === 'Aktif')) {
        const id = `spp-${Date.now()}-${s.id}`;
        await supabase.from('tagihan_spp').insert({
          id,
          santri_id: s.id,
          nama_santri: s.namaLengkap,
          nis: s.nis,
          kelas: s.kelasFormal,
          bulan,
          nominal,
          terbayar: 0,
          status: 'Belum Lunas',
          keterangan: `Syahriah & Asrama Bulan ${bulan}`
        });
      }
      showToast(`Tagihan massal bulan ${bulan} berhasil digenerate.`);
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal generate massal: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const topUpTabungan = async (santriId: string, nominal: number, keterangan: string) => {
    setIsLoading(true);
    try {
      const account = tabunganList.find(tb => tb.santriId === santriId);
      const newSaldo = (account?.saldo || 0) + nominal;

      await supabase.from('santri').update({ saldo_tabungan: newSaldo }).eq('id', santriId);

      const santri = santriList.find(s => s.id === santriId);
      await supabase.from('mutasi_tabungan').insert({
        id: `mut-${Date.now()}`,
        santri_id: santriId,
        nama_santri: santri?.namaLengkap || '',
        jenis: 'Top-Up (Setoran)',
        nominal,
        tanggal: new Date().toISOString().split('T')[0],
        keterangan
      });

      showToast('Top-up saldo tabungan berhasil.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal top-up: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const transaksiKantin = async (santriId: string, nominal: number, keterangan: string): Promise<{ success: boolean; message: string }> => {
    const account = tabunganList.find(tb => tb.santriId === santriId);
    if (!account) return { success: false, message: 'Akun tabungan santri tidak ditemukan.' };

    if (account.saldo < nominal) {
      return { success: false, message: `Transaksi ditolak! Saldo tidak mencukupi (Saldo: Rp ${account.saldo.toLocaleString('id-ID')}).` };
    }

    if (account.pengeluaranHariIni + nominal > account.batasJajanHarian) {
      return { success: false, message: `Transaksi ditolak! Melebihi batas jajan harian.` };
    }

    setIsLoading(true);
    try {
      const newSaldo = account.saldo - nominal;
      const newPengeluaran = account.pengeluaranHariIni + nominal;

      await supabase.from('santri').update({
        saldo_tabungan: newSaldo,
        pengeluaran_hari_ini: newPengeluaran
      }).eq('id', santriId);

      const santri = santriList.find(s => s.id === santriId);
      await supabase.from('mutasi_tabungan').insert({
        id: `mut-${Date.now()}`,
        santri_id: santriId,
        nama_santri: santri?.namaLengkap || '',
        jenis: 'Belanja Kantin',
        nominal,
        tanggal: new Date().toISOString().split('T')[0],
        keterangan
      });

      showToast('Transaksi belanja kantin berhasil disetujui.');
      await fetchAllData();
      return { success: true, message: 'Transaksi berhasil.' };
    } catch (err: any) {
      showToast('Gagal transaksi: ' + err.message);
      return { success: false, message: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  const addPerizinan = async (data: Omit<Perizinan, 'id' | 'status'>) => {
    setIsLoading(true);
    try {
      const id = `izin-${Date.now()}`;
      await supabase.from('perizinan_santri').insert({
        id,
        santri_id: data.santriId,
        nama_santri: data.namaSantri,
        nis: data.nis,
        kamar: data.kamar,
        jenis_izin: data.jenisIzin,
        keperluan: data.keperluan,
        tanggal_mulai: data.tanggalMulai,
        tanggal_kembali: data.tanggalKembali,
        status: 'Menunggu',
        izin_oleh: data.izinOleh
      });
      showToast('Pengajuan izin berhasil dikirim.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal mengajukan izin: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const updatePerizinanStatus = async (id: string, status: Perizinan['status']) => {
    setIsLoading(true);
    try {
      await supabase.from('perizinan_santri').update({ status }).eq('id', id);
      showToast('Status perizinan diperbarui.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal update izin: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const deletePerizinan = async (id: string) => {
    setIsLoading(true);
    try {
      await supabase.from('perizinan_santri').delete().eq('id', id);
      showToast('Perizinan dihapus.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal menghapus izin: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addDisiplin = async (data: Omit<DisiplinLog, 'id'>) => {
    setIsLoading(true);
    try {
      const id = `dsp-${Date.now()}`;
      await supabase.from('poin_kedisiplinan').insert({
        id,
        santri_id: data.santriId,
        nama_santri: data.namaSantri,
        nis: data.nis,
        kategori: data.kategori,
        deskripsi: data.deskripsi,
        poin: data.poin,
        bentuk_pembinaan: data.bentukPembinaan,
        tanggal: data.tanggal,
        pencatat: data.pencatat
      });

      const santri = santriList.find(s => s.id === data.santriId);
      if (santri) {
        const newPoin = Math.max(0, Math.min(100, santri.poinDisiplin + data.poin));
        await supabase.from('santri').update({ poin_disiplin: newPoin }).eq('id', data.santriId);
      }

      showToast('Catatan disiplin berhasil disimpan.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal catat disiplin: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteDisiplin = async (id: string) => {
    setIsLoading(true);
    try {
      const target = disiplinList.find(d => d.id === id);
      if (target) {
        const santri = santriList.find(s => s.id === target.santriId);
        if (santri) {
          const revertedPoin = Math.max(0, Math.min(100, santri.poinDisiplin - target.poin));
          await supabase.from('santri').update({ poin_disiplin: revertedPoin }).eq('id', target.santriId);
        }
      }
      await supabase.from('poin_kedisiplinan').delete().eq('id', id);
      showToast('Catatan disiplin dihapus.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal menghapus disiplin: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addNilai = async (data: Omit<NilaiSantri, 'id' | 'nilaiAkhir' | 'predikat'>) => {
    const nilaiAkhir = Math.round((data.nilaiTugas * 0.3) + (data.nilaiUts * 0.3) + (data.nilaiUas * 0.4));
    let predikat = 'Maqbul';
    if (data.kurikulum === 'Diniyah') {
      if (nilaiAkhir >= 90) predikat = 'Mumtaz';
      else if (nilaiAkhir >= 80) predikat = 'Jayyid Jiddan';
      else if (nilaiAkhir >= 70) predikat = 'Jayyid';
      else predikat = 'Maqbul';
    } else {
      if (nilaiAkhir >= 88) predikat = 'A (Sangat Baik)';
      else if (nilaiAkhir >= 78) predikat = 'B (Baik)';
      else if (nilaiAkhir >= 68) predikat = 'C (Cukup)';
      else predikat = 'D (Kurang)';
    }

    setIsLoading(true);
    try {
      await supabase.from('nilai_akademik').insert({
        id: `nil-${Date.now()}`,
        santri_id: data.santriId,
        nama_santri: data.namaSantri,
        nis: data.nis,
        kurikulum: data.kurikulum,
        mata_pelajaran: data.mataPelajaran,
        nilai_tugas: data.nilaiTugas,
        nilai_uts: data.nilaiUts,
        nilai_uas: data.nilaiUas,
        nilai_akhir: nilaiAkhir,
        predikat,
        catatan: data.catatan
      });
      showToast('Nilai akademik berhasil disimpan.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal simpan nilai: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteNilai = async (id: string) => {
    setIsLoading(true);
    try {
      await supabase.from('nilai_akademik').delete().eq('id', id);
      showToast('Nilai dihapus.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal hapus nilai: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addTahfidz = async (data: Omit<TahfidzLog, 'id'>) => {
    setIsLoading(true);
    try {
      await supabase.from('tahfidz_setoran').insert({
        id: `th-${Date.now()}`,
        santri_id: data.santriId,
        nama_santri: data.namaSantri,
        jenis: data.jenis,
        surat_ayat: data.suratAyat,
        juz: data.juz,
        predikat: data.predikat,
        tanggal: data.tanggal,
        ustadz: data.ustadz,
        catatan: data.catatan
      });

      if (data.jenis.includes('Ziyadah') && data.predikat === 'Lancar') {
        const santri = santriList.find(s => s.id === data.santriId);
        if (santri) {
          const newJuz = Math.min(30, santri.hafalanJuz + 1);
          await supabase.from('santri').update({ hafalan_juz: newJuz }).eq('id', data.santriId);
        }
      }

      showToast('Setoran tahfidz berhasil dicatat.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal simpan tahfidz: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteTahfidz = async (id: string) => {
    setIsLoading(true);
    try {
      await supabase.from('tahfidz_setoran').delete().eq('id', id);
      showToast('Log tahfidz dihapus.');
      await fetchAllData();
    } catch (err: any) {
      showToast('Gagal hapus tahfidz: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const updateKitabProgress = async (id: string, halamanSelesai: number) => {
    setKitabList(prev => prev.map(k => {
      if (k.id === id) {
        const status = halamanSelesai >= k.totalHalaman ? 'Selesai Khatam' : 'Sedang Dikaji';
        return { ...k, halamanSelesai, status };
      }
      return k;
    }));
    showToast('Progres kitab diperbarui.');
  };

  const resetToDefault = async () => {
    await seedDummyData();
  };

  return (
    <AppContext.Provider value={{
      session,
      user,
      userProfile,
      activeRole,
      setActiveRole,
      login,
      logout,
      tahunAjaran,
      setTahunAjaran,
      currentView,
      setCurrentView,
      santriList,
      kamarList,
      tagihanList,
      tabunganList,
      mutasiList,
      perizinanList,
      nilaiList,
      tahfidzList,
      kitabList,
      disiplinList,
      selectedSantriId,
      setSelectedSantriId,
      isLoading,
      toastMessage,
      setToastMessage,
      addSantri,
      updateSantri,
      deleteSantri,
      updateTagihanStatus,
      generateMassalSPP,
      topUpTabungan,
      transaksiKantin,
      addPerizinan,
      updatePerizinanStatus,
      deletePerizinan,
      addDisiplin,
      deleteDisiplin,
      addNilai,
      deleteNilai,
      addTahfidz,
      deleteTahfidz,
      updateKitabProgress,
      seedDummyData,
      resetToDefault
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
