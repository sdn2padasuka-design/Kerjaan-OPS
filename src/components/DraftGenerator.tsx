/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SchoolProfile } from '../types';
import { MessageSquare, Copy, Check, Send, Sparkles, Printer, Loader2, RefreshCw, Users, Wallet, FileText, Calendar, Coins, Building2, FileSignature, GraduationCap } from 'lucide-react';

interface DraftGeneratorProps {
  schoolProfile: SchoolProfile;
}

// Helper to convert typical Google Drive links into high-performance web-renderable direct links
function getDirectLogoUrl(url?: string): string {
  if (!url) return '';
  if (url.includes('googleusercontent.com') || url.startsWith('data:')) {
    return url;
  }
  // Extract file ID from drive file links
  const fileIdMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (fileIdMatch && fileIdMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${fileIdMatch[1]}`;
  }
  return url;
}

export default function DraftGenerator({ schoolProfile }: DraftGeneratorProps) {
  const [target, setTarget] = useState('Bapak/Ibu Guru dan Tenaga Kependidikan (GTK)');
  const [deadline, setDeadline] = useState('25 Juli 2026');
  const [content, setContent] = useState('1. Lakukan pengecekan data mandiri di portal GTK.\n2. Pastikan NIK, No. KK, dan Nama Lengkap sesuai Dukcapil.\n3. Periksa riwayat kenaikan gaji berkala dan pangkat terakhir.\n4. Laporkan ke operator jika ada perbedaan status penugasan.');
  
  const [draftText, setDraftText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState<'keuangan_sarpras' | 'persuratan_akademik'>('persuratan_akademik');

  const templates = {
    keuangan_sarpras: [
      {
        id: 'bosp',
        label: 'SPJ BOSP',
        target: 'Bapak/Ibu Penanggung Jawab Kegiatan & Bendahara BOSP',
        deadline: '31 Juli 2026',
        content: '1. Serahkan nota/kuitansi pembelanjaan yang sah dan berstempel toko.\n2. Sertakan faktur pembelian barang secara rinci.\n3. Lampirkan foto dokumentasi serah terima barang/kegiatan.',
        desc: 'Pemberitahuan penyerahan nota SPJ pembelanjaan dana operasional sekolah.'
      },
      {
        id: 'pip',
        label: 'Berkas PIP',
        target: 'Bapak/Ibu Wali Kelas & Orang Tua/Wali Siswa',
        deadline: '28 Juli 2026',
        content: '1. Fotokopi Kartu Keluarga (KK) & Akta Kelahiran Siswa.\n2. Fotokopi KIP (Kartu Indonesia Pintar) jika ada.\n3. Surat Keterangan Aktif Belajar.\n4. Fotokopi buku tabungan SimPel halaman depan.',
        desc: 'Pemberitahuan kelengkapan berkas untuk pencairan dana bantuan PIP.'
      },
      {
        id: 'sarpras',
        label: 'Cek Sarpras',
        target: 'Seluruh Wali Kelas & Penanggung Jawab Ruangan',
        deadline: '22 Juli 2026',
        content: '1. Lakukan inventarisasi kondisi kursi, meja, dan lemari kelas.\n2. Cek fungsi kelistrikan (lampu, stopkontak, kipas angin/AC).\n3. Laporkan daftar kerusakan atau kekurangan sarpras lewat formulir online.',
        desc: 'Pengecekan rutin sarana prasarana ruang kelas jelang tahun ajaran baru.'
      }
    ],
    persuratan_akademik: [
      {
        id: 'dapodik',
        label: 'Update Dapodik',
        target: 'Bapak/Ibu Guru dan Tenaga Kependidikan (GTK)',
        deadline: '25 Juli 2026',
        content: '1. Lakukan pengecekan data mandiri di portal GTK.\n2. Pastikan NIK, No. KK, dan Nama Lengkap sesuai Dukcapil.\n3. Periksa riwayat kenaikan gaji berkala dan pangkat terakhir.\n4. Laporkan ke operator jika ada perbedaan status penugasan.',
        desc: 'Pemberitahuan kepada guru untuk melakukan pemutakhiran data profil mandiri.'
      },
      {
        id: 'rapat',
        label: 'Rapat Akademik',
        target: 'Seluruh Dewan Guru & Staf Tata Usaha',
        deadline: 'Bahas besok pukul 09.00 WIB',
        content: '1. Kehadiran tepat waktu di Ruang Pertemuan Utama.\n2. Siapkan draf Rencana Pelaksanaan Pembelajaran (RPP).\n3. Bawa catatan evaluasi proses belajar mengajar semester lalu.',
        desc: 'Undangan rapat pembagian tugas mengajar dan persiapan kurikulum.'
      },
      {
        id: 'absensi',
        label: 'Setor Absensi',
        target: 'Bapak/Ibu Wali Kelas (Kelas 1 - 6)',
        deadline: 'Tiap tanggal 25 bulan berjalan',
        content: '1. Rekap seluruh absensi harian siswa (Sakit, Izin, Alfa).\n2. Isi formulir rekap bulanan di map administrasi kelas.\n3. Serahkan berkas fisik atau file digital ke bagian Kesiswaan/Kurikulum.',
        desc: 'Pengumpulan berkas kehadiran siswa bulanan untuk tertib administrasi.'
      }
    ]
  };

  // Initialize with the first template draft locally
  useEffect(() => {
    generateLocalDraft();
  }, [schoolProfile]);

  // Generate a basic draft locally as a fallback or initial draft
  const generateLocalDraft = (customTarget = target, customDeadline = deadline, customContent = content) => {
    const dateStr = new Date().toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const standardText = `*PENGUMUMAN PENTING: PEMBERITAHUAN SEGERA*

Kepada Yth. ${customTarget}
di *${schoolProfile.schoolName}*

Mohon kerjasamanya untuk segera menindaklanjuti informasi penting berikut:

${customContent}

*Batas Waktu:* ${customDeadline}

Terima kasih atas perhatian dan kerja sama Bapak/Ibu sekalian.

Salam Hormat,
*${schoolProfile.operatorName}*
Operator Sekolah (NPSN: ${schoolProfile.npsn})
_${schoolProfile.schoolName}_
_Dikirim pada: ${dateStr}_`;

    setDraftText(standardText.split('\n').map(line => line.trim()).join('\n'));
  };

  const handleSelectTemplate = (templateId: string) => {
    const allTemplates = [...templates.keuangan_sarpras, ...templates.persuratan_akademik];
    const selected = allTemplates.find(t => t.id === templateId);
    if (selected) {
      setTarget(selected.target);
      setDeadline(selected.deadline);
      setContent(selected.content);
      generateLocalDraft(selected.target, selected.deadline, selected.content);
    }
  };

  // Generate with AI using server-side Gemini
  const handleGenerateWithAI = async () => {
    setIsGenerating(true);
    setError('');
    try {
      const response = await fetch('/api/generate-announcement', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          target,
          deadline,
          content,
          schoolProfile
        }),
      });

      const contentType = response.headers.get('content-type');
      let data: any = null;
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        // Check if it's the "The page cannot be displayed..." or similar error page
        if (text.includes('page cannot be displayed') || text.includes('could not be found')) {
          throw new Error('Server sedang bersiap atau tidak merespon. Silakan coba beberapa saat lagi.');
        }
        throw new Error(text.slice(0, 100) || 'Gagal terhubung dengan server (Respon bukan JSON).');
      }

      if (!response.ok) {
        throw new Error(data?.error || 'Gagal terhubung dengan server AI.');
      }

      if (data && data.text) {
        setDraftText(data.text);
      } else {
        throw new Error('Format respon AI tidak valid.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Terjadi kesalahan saat menghubungi asisten AI.');
      // Fallback to local draft if AI fails
      generateLocalDraft();
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(draftText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintDraftPDF = () => {
    const schoolName = schoolProfile?.schoolName || 'SD Negeri Nusantara';
    const operatorName = schoolProfile?.operatorName || 'Ahmad Mulyana';
    const npsn = schoolProfile?.npsn || '10203040';
    const district = schoolProfile?.district || 'Kec. Lembang, Kab. Bandung Barat';
    const logoUrl = schoolProfile?.logoUrl || '';
    const kopHeader1 = schoolProfile?.kopHeader1 || 'PEMERINTAH KABUPATEN / KOTA ADMINISTRASI';
    const kopHeader2 = schoolProfile?.kopHeader2 || 'DINAS PENDIDIKAN DAN KEBUDAYAAN';
    const kopEmail = schoolProfile?.kopEmail || 'info@sekolah.sch.id';
    const kopRightLogo = schoolProfile?.kopRightLogo || 'https://drive.google.com/file/d/1NqdBA47chwWajBie9KQ0CSy4eYK4qPdp/view?usp=sharing';

    // Convert logo url if present
    const directLogoUrl = logoUrl ? getDirectLogoUrl(logoUrl) : '';
    const logoHtml = directLogoUrl 
      ? `<img src="${directLogoUrl}" style="max-width: 100%; max-height: 100%; object-fit: contain;" />`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="width: 2.5rem; height: 2.5rem; color: #64748b;"><path d="M22 10v6M2 10l10-5 10 5-10 5z" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

    const directRightLogoUrl = getDirectLogoUrl(kopRightLogo);
    const rightLogoHtml = directRightLogoUrl
      ? `<img src="${directRightLogoUrl}" style="max-width: 100%; max-height: 100%; object-fit: contain;" alt="Logo Instansi Kanan" />`
      : `<img src="https://lh3.googleusercontent.com/d/1NqdBA47chwWajBie9KQ0CSy4eYK4qPdp" style="max-width: 100%; max-height: 100%; object-fit: contain;" alt="Logo Kemendikbud" />`;

    const dateStr = new Date().toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const docTitle = 'PENGUMUMAN RESMI SATUAN PENDIDIKAN';

    // Convert markdown indicators like * and _ into correct printable tag structures
    let cleanHtmlContent = draftText
      .replace(/\*(.*?)\*/g, '<strong>$1</strong>')
      .replace(/_(.*?)_/g, '<em>$1</em>')
      .split('\n')
      .join('<br />');

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Gagal membuka jendela cetak. Pastikan pop-up diizinkan di browser Anda.');
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${docTitle} - ${schoolName}</title>
          <meta charset="UTF-8">
          <style>
            @media print {
              body { margin: 1.5cm; }
              button { display: none !important; }
            }
            body {
              font-family: 'Inter', system-ui, -apple-system, sans-serif;
              color: #1e293b;
              margin: 30px auto;
              max-width: 800px;
              padding: 0 20px;
              line-height: 1.6;
            }
            .letterhead {
              display: flex;
              align-items: center;
              justify-content: space-between;
              border-bottom: 3px double #0f172a;
              padding-bottom: 12px;
              margin-bottom: 30px;
            }
            .lh-text {
              text-align: center;
              flex-grow: 1;
            }
            .lh-title-1 { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #475569; margin: 0; }
            .lh-title-2 { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #0f172a; margin: 2px 0 0 0; }
            .lh-title-3 { font-size: 15px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; color: #000; margin: 2px 0 0 0; }
            .lh-meta { font-size: 9px; font-family: monospace; color: #64748b; margin: 6px 0 0 0; }
            
            .announcement-box {
              border: 1px solid #e2e8f0;
              background-color: #ffffff;
              padding: 35px;
              border-radius: 12px;
              min-height: 350px;
              box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.05);
            }
            .doc-header-num {
              text-align: center;
              font-size: 11px;
              font-family: monospace;
              color: #64748b;
              margin-bottom: 25px;
              text-transform: uppercase;
            }
            .doc-title {
              text-align: center;
              font-size: 14px;
              font-weight: 800;
              text-transform: uppercase;
              letter-spacing: 1px;
              margin-bottom: 5px;
              text-decoration: underline;
            }
            .content-text {
              font-size: 12px;
              color: #1e293b;
              text-align: justify;
              margin: 20px 0;
            }
            .signature-section {
              margin-top: 40px;
              display: flex;
              justify-content: flex-end;
              font-size: 11px;
            }
            .sig-box {
              text-align: center;
              width: 250px;
            }
            .print-btn {
              position: fixed;
              bottom: 20px;
              right: 20px;
              background-color: #2563eb;
              color: white;
              border: none;
              padding: 10px 18px;
              border-radius: 8px;
              font-size: 12px;
              font-weight: bold;
              cursor: pointer;
              box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
              transition: background-color 0.15s;
            }
            .print-btn:hover { background-color: #1d4ed8; }
          </style>
        </head>
        <body>
          <div class="letterhead">
            <div style="width: 50px; height: 50px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
              ${logoHtml}
            </div>
            <div class="lh-text">
              <h2 class="lh-title-1">${kopHeader1}</h2>
              <h1 class="lh-title-2">${kopHeader2}</h1>
              <h1 class="lh-title-3">${schoolName}</h1>
              <p class="lh-meta">NPSN: ${npsn} | Wilayah: ${district} | Email Kontak: ${kopEmail}</p>
            </div>
            <div style="width: 50px; height: 50px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
              ${rightLogoHtml}
            </div>
          </div>

          <div class="announcement-box">
            <div class="doc-title">${docTitle}</div>
            <div class="doc-header-num">Nomor: ______ / DISDIK / SECR / 2026</div>

            <div class="content-text">
              ${cleanHtmlContent}
            </div>

            <div class="signature-section">
              <div class="sig-box">
                <p>Bandung Barat, ${dateStr}</p>
                <p style="font-weight: bold; margin-top: 5px;">Operator Satuan Kependidikan</p>
                <div style="height: 65px;"></div>
                <p style="text-decoration: underline; font-weight: bold;">${operatorName}</p>
                <p style="color: #64748b; font-size: 9px; font-family: monospace;">NPSN: ${npsn}</p>
              </div>
            </div>
          </div>

          <button class="print-btn" onclick="window.print()">Cetak / Simpan PDF</button>

          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 500);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(draftText)}`;

  return (
    <div id="draft-generator" className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col h-full justify-between transition-all duration-300">
      <div className="space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm tracking-tight">Asisten Pembuat Pengumuman</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Generate draf info resmi sekolah & grup komunikasi</p>
            </div>
          </div>
          <span className="text-[9px] bg-indigo-50 text-indigo-700 px-2 py-1 rounded-lg font-bold flex items-center gap-1 shrink-0">
            <Sparkles className="w-3 h-3 text-indigo-500 animate-pulse" /> AI Gemini
          </span>
        </div>

        {/* Templates Inspirasi Cepat */}
        <div className="space-y-3">
          <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Inspirasi Kategori & Topik
          </span>
          
          {/* Category Tabs */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100/80 rounded-xl border border-slate-200/30">
            <button
              type="button"
              onClick={() => {
                setActiveCategory('persuratan_akademik');
                handleSelectTemplate(templates.persuratan_akademik[0].id);
              }}
              className={`py-1.5 px-2 text-[10px] font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeCategory === 'persuratan_akademik'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200/10 font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <FileSignature className="w-3.5 h-3.5" />
              <span>Persuratan & Akademik</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('keuangan_sarpras');
                handleSelectTemplate(templates.keuangan_sarpras[0].id);
              }}
              className={`py-1.5 px-2 text-[10px] font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeCategory === 'keuangan_sarpras'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200/10 font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Coins className="w-3.5 h-3.5" />
              <span>Keuangan & Sarpras</span>
            </button>
          </div>

          {/* Template Buttons */}
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-50/80 rounded-xl border border-slate-100/50">
            {templates[activeCategory].map(t => {
              const isSelected = 
                (t.id === 'dapodik' && target.includes('GTK')) ||
                (t.id === 'pip' && target.includes('Orang Tua/Wali')) ||
                (t.id === 'bosp' && target.includes('Bendahara BOSP')) ||
                (t.id === 'sarpras' && target.includes('Ruangan')) ||
                (t.id === 'rapat' && target.includes('Dewan Guru')) ||
                (t.id === 'absensi' && target.includes('Wali Kelas (Kelas 1 - 6)'));
              
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectTemplate(t.id)}
                  className={`py-2 px-1 text-[10px] font-bold rounded-lg transition-all duration-150 cursor-pointer truncate flex items-center justify-center gap-1.5 ${
                    isSelected 
                      ? 'bg-blue-600 text-white shadow-xs' 
                      : 'bg-white text-slate-600 hover:text-slate-800 hover:bg-slate-100/50 border border-slate-100 shadow-3xs'
                  }`}
                  title={t.desc}
                >
                  {t.id === 'dapodik' && <Users className="w-3 h-3 shrink-0" />}
                  {t.id === 'pip' && <Coins className="w-3 h-3 shrink-0" />}
                  {t.id === 'bosp' && <Wallet className="w-3 h-3 shrink-0" />}
                  {t.id === 'sarpras' && <Building2 className="w-3 h-3 shrink-0" />}
                  {t.id === 'rapat' && <GraduationCap className="w-3 h-3 shrink-0" />}
                  {t.id === 'absensi' && <FileText className="w-3 h-3 shrink-0" />}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <Users className="w-3 h-3 text-slate-400" />
                Target Penerima
              </label>
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 focus:outline-none bg-slate-50/40 focus:bg-white transition"
                placeholder="Contoh: Bapak/Ibu Guru, Orang Tua Siswa"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <Calendar className="w-3 h-3 text-slate-400" />
                Batas Waktu / Deadline
              </label>
              <input
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 focus:outline-none bg-slate-50/40 focus:bg-white transition"
                placeholder="Contoh: 25 Juli 2026, Segera"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Isi Pokok Informasi (Poin Kasar)
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 focus:outline-none resize-none bg-slate-50/40 focus:bg-white transition leading-relaxed"
              placeholder="Tulis poin-poin mentah pengumuman yang ingin disampaikan..."
            />
          </div>

          {/* AI Trigger button */}
          <button
            id="btn-optimize-announcement-ai"
            type="button"
            onClick={handleGenerateWithAI}
            disabled={isGenerating || !content.trim()}
            className="w-full py-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 hover:from-blue-700 hover:via-indigo-700 hover:to-indigo-800 disabled:from-slate-300 disabled:to-slate-400 text-white rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg disabled:cursor-not-allowed disabled:shadow-none"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white/80" />
                <span>Menyusun Redaksi Terbaik dengan AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>Rapikan Bahasa dengan AI (Sopan & Resmi)</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 text-xs rounded-xl flex gap-2">
            <span className="shrink-0">⚠️</span>
            <span>Gagal memanggil AI: {error}. Draf lokal telah diperbarui sebagai cadangan.</span>
          </div>
        )}

        {/* Output Textarea (Directly Editable with nice Paper effect!) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Pratinjau Hasil Format (Bisa Diedit Manual)
            </label>
            <span className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono">
              Format WhatsApp (*tebal*, _miring_)
            </span>
          </div>
          
          <div className="relative group border border-slate-150 rounded-xl overflow-hidden shadow-2xs">
            {/* Paper watermarked line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-indigo-600"></div>
            
            <textarea
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              className="w-full p-4 text-[11px] font-mono text-slate-700 bg-slate-50/50 border-none h-[180px] overflow-y-auto leading-relaxed focus:bg-white focus:outline-none transition resize-none"
              placeholder="Draf pengumuman akan muncul di sini dan dapat Anda edit secara bebas..."
            />
          </div>
        </div>
      </div>

      {/* Copy, PDF, and share buttons */}
      <div className="flex gap-2.5 mt-5 pt-4 border-t border-slate-100">
        <button
          id="btn-copy-draft"
          onClick={handleCopy}
          className="flex-1 py-2.5 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer bg-white shadow-3xs"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-600 font-bold">Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-slate-450" />
              <span>Salin Teks</span>
            </>
          )}
        </button>
        
        <button
          id="btn-print-draft-pdf"
          onClick={handlePrintDraftPDF}
          className="flex-1 py-2.5 text-xs font-semibold bg-blue-50 hover:bg-blue-100/80 text-blue-700 border border-blue-100 hover:border-blue-200 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-3xs"
          title="Unduh draf pengumuman sebagai PDF resmi"
        >
          <Printer className="w-4 h-4" />
          <span>Unduh PDF</span>
        </button>

        <a
          id="btn-send-whatsapp"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          referrerPolicy="no-referrer"
          className="flex-1 py-2.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition flex items-center justify-center gap-2 shadow-sm text-center cursor-pointer hover:shadow-emerald-100"
          title="Kirim ke grup WhatsApp"
        >
          <Send className="w-3.5 h-3.5 text-emerald-100" />
          <span>Kirim WA</span>
        </a>
      </div>
    </div>
  );
}
