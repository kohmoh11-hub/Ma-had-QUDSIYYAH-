export type Role = 'Super Admin' | 'Ustadz/Pengajar' | 'Musyrif' | 'Bendahara' | 'Wali Santri';

export type SantriStatus = 'Aktif' | 'Cuti' | 'Boyong' | 'Lulus';

export type Gender = 'Laki-laki' | 'Perempuan';

export interface Santri {
  id: string;
  nis: string;
  namaLengkap: string;
  panggilan: string;
  jenisKelamin: Gender;
  tempatLahir: string;
  tanggalLahir: string;
  namaWali: string;
  noWaWali: string;
  alamat: string;
  kelasFormal: string; // e.g. "Kelas 7 SMP", "Kelas 10 SMA"
  kelasDiniyah: string; // e.g. "Ula 1", "Wustha 2", "Ulya"
  kamarId: string;
  namaKamar: string;
  status: SantriStatus;
  fotoUrl: string;
  tanggalMasuk: string;
  poinDisiplin: number;
  catatanKesehatan: string;
  hafalanJuz: number;
  sppStatusBulanIni: 'Lunas' | 'Belum Lunas' | 'Sebagian' | 'Menunggu Verifikasi';
}

export interface KamarAsrama {
  id: string;
  namaKamar: string;
  gedung: string;
  musyrifId: string;
  namaMusyrif: string;
  kapasitas: number;
  terisi: number;
  keterangan: string;
}

export interface TagihanSPP {
  id: string;
  santriId: string;
  namaSantri: string;
  nis: string;
  kelas: string;
  bulan: string; // e.g. "November 2026", "Desember 2026"
  nominal: number;
  terbayar: number;
  status: 'Lunas' | 'Belum Lunas' | 'Sebagian' | 'Menunggu Verifikasi';
  tanggalBayar?: string;
  metode?: 'Tunai' | 'Transfer Bank' | 'QRIS';
  keterangan?: string;
}

export interface TabunganSantri {
  santriId: string;
  namaSantri: string;
  nis: string;
  saldo: number;
  batasJajanHarian: number;
  pengeluaranHariIni: number;
}

export interface MutasiTabungan {
  id: string;
  santriId: string;
  namaSantri: string;
  jenis: 'Top-Up (Setoran)' | 'Belanja Kantin' | 'Tarik Tunai';
  nominal: number;
  tanggal: string;
  keterangan: string;
}

export type JenisIzin = 'Pulang ke Rumah' | 'Keluar Kompleks Sementara' | 'Sakit ke RS';

export interface Perizinan {
  id: string;
  santriId: string;
  namaSantri: string;
  nis: string;
  kamar: string;
  jenisIzin: JenisIzin;
  keperluan: string;
  tanggalMulai: string;
  tanggalKembali: string;
  status: 'Menunggu' | 'Disetujui' | 'Ditolak' | 'Sedang Izin' | 'Sudah Kembali' | 'Terlambat Kembali';
  izinOleh: string;
}

export interface NilaiSantri {
  id: string;
  santriId: string;
  namaSantri: string;
  nis: string;
  kurikulum: 'Diniyah' | 'Formal';
  mataPelajaran: string;
  nilaiTugas: number;
  nilaiUts: number;
  nilaiUas: number;
  nilaiAkhir: number;
  predikat: string;
  catatan?: string;
}

export interface TahfidzLog {
  id: string;
  santriId: string;
  namaSantri: string;
  jenis: 'Ziyadah (Hafalan Baru)' | 'Murajaah (Mengulang)';
  suratAyat: string;
  juz: number;
  predikat: 'Lancar' | 'Kurang Lancar' | 'Ulang';
  tanggal: string;
  ustadz: string;
  catatan: string;
}

export interface KitabKhataman {
  id: string;
  namaKitab: string;
  kategori: 'Fikih' | 'Nahwu/Shorof' | 'Akhlaq' | 'Tauhid' | 'Al-Quran';
  kelasTarget: string;
  totalHalaman: number;
  halamanSelesai: number;
  pengampu: string;
  status: 'Sedang Dikaji' | 'Selesai Khatam';
}

export interface DisiplinLog {
  id: string;
  santriId: string;
  namaSantri: string;
  nis: string;
  kategori: 'Pelanggaran Ringan' | 'Pelanggaran Sedang' | 'Pelanggaran Berat' | 'Poin Prestasi/Kebaikan';
  deskripsi: string;
  poin: number;
  bentukPembinaan: string;
  tanggal: string;
  pencatat: string;
}
