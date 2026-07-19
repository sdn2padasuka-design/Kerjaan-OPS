/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ToolItem } from '../types';

export const TOOLS_DATA: ToolItem[] = [
  // CATEGORY: core (Data Pokok & Kependidikan)
  {
    id: 'dapodik',
    name: 'Dapodik',
    url: 'http://localhost:5774/',
    category: 'core',
    description: 'Aplikasi utama Data Pokok Pendidikan lokal untuk sinkronisasi data siswa, guru, sarpras, dan sekolah.',
    iconName: 'Server',
    badge: 'Local (Offline)'
  },
  {
    id: 'sp-datadik',
    name: 'SP Datadik',
    url: 'https://sp.datadik.kemendikdasmen.go.id/',
    category: 'core',
    description: 'Sistem Informasi Manajemen Satuan Pendidikan untuk manajemen akun PTK, verifikasi profil, dan sinkronisasi pusat.',
    iconName: 'Globe',
    badge: 'Online'
  },
  {
    id: 'verval-pd',
    name: 'VerVal Peserta Didik',
    url: 'https://sso.data.kemendikdasmen.go.id/sys/login?appkey=348310F2-0262-4F5D-B7D1-41F92ECDCA93',
    category: 'core',
    description: 'Verifikasi dan validasi data NISN, identitas kependudukan siswa, dan penyelarasan dengan dukcapil.',
    iconName: 'UserCheck',
    badge: 'Pusat'
  },
  {
    id: 'verval-ptk',
    name: 'VerVal PTK',
    url: 'https://sso.data.kemendikdasmen.go.id/sys/login?appkey=ECAEF583-9134-43B6-B092-01E9E864FB23',
    category: 'core',
    description: 'Verifikasi dan validasi Pendidik & Tenaga Kependidikan (PTK) untuk penerbitan NUPTK serta penugasan.',
    iconName: 'ShieldAlert',
    badge: 'Pusat'
  },

  // CATEGORY: finance (Keuangan & Sarpras)
  {
    id: 'aplikasi-bosp',
    name: 'Aplikasi BOSP',
    url: 'https://datastudio.google.com/reporting/8f44a46b-b18c-4dc7-9b6d-85e6bd069c82/page/7RE1F?utm_medium=social&utm_source=heylink.me',
    category: 'finance',
    description: 'Dashboard pelaporan real-time dana Bantuan Operasional Satuan Pendidikan (BOSP) melalui Google Data Studio.',
    iconName: 'LayoutDashboard',
    badge: 'Data Studio'
  },
  {
    id: 'bos-online',
    name: 'BOS Online',
    url: 'https://bosp.kemendikdasmen.go.id/portal/welcome',
    category: 'finance',
    description: 'Portal resmi Kemendikdasmen untuk konfirmasi penerimaan, pelaporan RKAS, dan penyaluran dana BOSP.',
    iconName: 'Wallet',
    badge: 'Resmi'
  },
  {
    id: 'informasi-pip',
    name: 'Informasi PIP',
    url: 'https://datastudio.google.com/reporting/fd01ae90-5e7a-4433-83cb-8b40c9dc2e00/page/PaL1F',
    category: 'finance',
    description: 'Dashboard pemantauan penerima dana Program Indonesia Pintar (PIP), status pencairan, dan siswa nominasi.',
    iconName: 'CreditCard',
    badge: 'PIP'
  },
  {
    id: 'atisisbada',
    name: 'Atisisbada',
    url: 'https://kbb.atisisbada.id/index.php?',
    category: 'finance',
    description: 'Sistem Informasi Manajemen Aset dan Barang Daerah (KBB) untuk mencatat inventarisasi sarpras sekolah.',
    iconName: 'Box',
    badge: 'Aset Daerah'
  },
  {
    id: 'e-persediaan',
    name: 'E-Persediaan',
    url: 'https://kbb.e-persediaan.id/2026/',
    category: 'finance',
    description: 'Aplikasi pencatatan stok persediaan barang habis pakai sekolah tahun anggaran berjalan.',
    iconName: 'ClipboardList',
    badge: 'Persediaan'
  },

  // CATEGORY: student (Kesiswaan & Alumni)
  {
    id: 'data-siswa',
    name: 'Data Siswa (Google Sheets)',
    url: 'https://script.google.com/macros/s/AKfycbwVYe-xgjL3jhpP6cuPoNNm7ADGX8ZCIu-EmkF-bAmmzBbTcxUNhGvS1XQinVgNBhE/exec',
    category: 'student',
    description: 'Aplikasi internal webapp Apps Script untuk pencarian cepat, filter, dan monitoring database siswa aktif.',
    iconName: 'Users',
    badge: 'Sheets API'
  },
  {
    id: 'mutasi-masuk',
    name: 'Mutasi Siswa (Masuk)',
    url: 'https://script.google.com/macros/s/AKfycbxOpCoxNiEdifiuNfO_o6x5Dx8srsI0OeFOdm1ty-DN1ivL-J9htw27QwntEyuXjIARKw/exec',
    category: 'student',
    description: 'Formulir pencatatan dan pengelolaan berkas siswa yang pindah masuk ke satuan pendidikan.',
    iconName: 'UserPlus',
    badge: 'Mutasi'
  },
  {
    id: 'mutasi-keluar',
    name: 'Mutasi Siswa (Keluar)',
    url: 'https://script.google.com/macros/s/AKfycbx_dyhBC3FwsPjogPmqQyshsRFCEscR0-jXdh2Q0PEjz0WAKLSatJOLgZsku0MS1-8Q/exec',
    category: 'student',
    description: 'Formulir pencatatan surat keterangan pindah sekolah siswa keluar dari satuan pendidikan.',
    iconName: 'UserMinus',
    badge: 'Mutasi'
  },
  {
    id: 'portal-alumni',
    name: 'Portal Alumni',
    url: 'https://script.google.com/macros/s/AKfycbwaUvGXuRgFRU-HY1FYLgSv2LbnCb8BzgQZcl5pQ7n8ERvX646F0wF4Yl2D_S6iqKp4/exec',
    category: 'student',
    description: 'Aplikasi database penelusuran (tracer study) alumni sekolah, lulusan, dan kelanjutan studi.',
    iconName: 'GraduationCap',
    badge: 'Alumni'
  },
  {
    id: 'ijazah',
    name: 'Verifikasi Ijazah',
    url: 'https://ijazah.data.kemendikdasmen.go.id/',
    category: 'student',
    description: 'Layanan verifikasi keabsahan ijazah kelulusan siswa secara nasional melalui pangkalan data pusat.',
    iconName: 'Award',
    badge: 'Ijazah'
  },

  // CATEGORY: academic (Akademik & Dokumen)
  {
    id: 'google-drive',
    name: 'Google Drive Operator',
    url: 'https://drive.google.com/drive/folders/1bcNpWsRRFiL4ELsT_OZ5VP0R8CtjVSCr',
    category: 'academic',
    description: 'Penyimpanan awan terpusat untuk mengelola seluruh dokumen, berkas SPJ BOSP, format SPTJM, dan arsip penting Operator Sekolah.',
    iconName: 'FolderOpen',
    badge: 'GDrive'
  },
  {
    id: 'nomor-surat',
    name: 'Registrasi Nomor Surat',
    url: 'https://script.google.com/macros/s/AKfycbymgS1xGdei7bJf0-set2g_lnBkrXd70S2mkouM3oQoIZXFpWj74-HsDB12K74ZOd2csA/exec?utm_medium=social&utm_source=heylink.me',
    category: 'academic',
    description: 'Aplikasi penomoran otomatis surat keluar sekolah untuk arsip tata usaha sekolah.',
    iconName: 'FileText',
    badge: 'Persuratan'
  },
  {
    id: 'hasil-tka',
    name: 'Hasil Tes Kemampuan Akademik',
    url: 'https://script.google.com/macros/s/AKfycbzZkw3_PkSrh_56rKW7yDP7Ty5eDo4bxeYFm1B4YffpHZJS101g6034_738j64vVrxj/exec',
    category: 'academic',
    description: 'Aplikasi monitoring hasil TKA siswa kelas akhir dan analisis kompetensi siswa.',
    iconName: 'BarChart3',
    badge: 'Hasil Ujian'
  },
  {
    id: 'tka-portal',
    name: 'Portal Resmi TKA',
    url: 'https://tka.kemendikdasmen.go.id',
    category: 'academic',
    description: 'Situs resmi pendaftaran dan penjadwalan Tes Kemampuan Akademik kementerian.',
    iconName: 'Layers',
    badge: 'TKA'
  },

  // CATEGORY: staff (Pendidik & Tenaga Kependidikan)
  {
    id: 'info-gtk',
    name: 'INFO GTK',
    url: 'https://info.gtk.kemendikdasmen.go.id/',
    category: 'staff',
    description: 'Layanan validasi data guru dan kepangkatan untuk pencairan tunjangan profesi pendidik (TPG).',
    iconName: 'Briefcase',
    badge: 'Guru'
  },
  {
    id: 'e-kinerja',
    name: 'E-Kinerja BKN',
    url: 'https://kinerja.bkn.go.id/login',
    category: 'staff',
    description: 'Sistem aplikasi pengelolaan kinerja ASN / PPPK guru untuk pelaporan SKP periodik.',
    iconName: 'TrendingUp',
    badge: 'BKN ASN'
  },
  {
    id: 'simpkb',
    name: 'SimPKB',
    url: 'https://akun.simpkb.id',
    category: 'staff',
    description: 'Sistem Informasi Manajemen Pengembangan Keprofesian Berkelanjutan untuk akses PPG, KKG, dan Diklat.',
    iconName: 'Fingerprint',
    badge: 'SimPKB'
  }
];
