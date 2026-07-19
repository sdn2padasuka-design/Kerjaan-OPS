/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { TaskItem, SchoolProfile } from '../types';
import { CheckSquare, Square, Trash2, Plus, Calendar, AlertCircle, RefreshCw, Printer } from 'lucide-react';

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

interface TaskTrackerProps {
  schoolProfile?: SchoolProfile;
}

export default function TaskTracker({ schoolProfile }: TaskTrackerProps) {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  // Pre-populated templates for quick adding
  const PRESET_TASKS = [
    { title: 'Sinkronisasi Aplikasi Dapodik Lokal ke Pusat', priority: 'high', category: 'Dapodik' },
    { title: 'Verifikasi & Validasi NISN Siswa Baru di Verval PD', priority: 'high', category: 'Verval' },
    { title: 'Cek Kelayakan Tunjangan Guru di INFO GTK', priority: 'medium', category: 'GTK' },
    { title: 'Pelaporan Realisasi Tahap BOSP di Portal Online', priority: 'high', category: 'Keuangan' },
    { title: 'Registrasi Arsip Nomor Surat Keluar Terakhir', priority: 'low', category: 'Persuratan' },
    { title: 'Input Pengajuan Siswa Penerima PIP Baru', priority: 'medium', category: 'PIP' },
    { title: 'Update Mutasi Siswa Masuk & Keluar Bulan Ini', priority: 'medium', category: 'Siswa' }
  ];

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('op_school_tasks');
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading tasks', e);
      }
    } else {
      // Default initial tasks
      const initial: TaskItem[] = [
        { id: '1', title: 'Sinkronisasi Aplikasi Dapodik Lokal ke Pusat', completed: false, priority: 'high', category: 'Dapodik' },
        { id: '2', title: 'Verifikasi & Validasi NISN Siswa Baru di Verval PD', completed: true, priority: 'high', category: 'Verval' },
        { id: '3', title: 'Pelaporan Realisasi Tahap BOSP di Portal Online', completed: false, priority: 'high', category: 'Keuangan' },
        { id: '4', title: 'Cek Kelayakan Tunjangan Guru di INFO GTK', completed: false, priority: 'medium', category: 'GTK' },
      ];
      setTasks(initial);
      localStorage.setItem('op_school_tasks', JSON.stringify(initial));
    }
  }, []);

  // Save to local storage
  const saveTasks = (updatedTasks: TaskItem[]) => {
    setTasks(updatedTasks);
    localStorage.setItem('op_school_tasks', JSON.stringify(updatedTasks));
  };

  const handleAddTask = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newTitle.trim()) return;

    const newTask: TaskItem = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      completed: false,
      priority: newPriority,
      category: 'Kustom'
    };

    saveTasks([newTask, ...tasks]);
    setNewTitle('');
  };

  const handleAddPreset = (preset: typeof PRESET_TASKS[0]) => {
    const newTask: TaskItem = {
      id: Date.now().toString(),
      title: preset.title,
      completed: false,
      priority: preset.priority as 'low' | 'medium' | 'high',
      category: preset.category
    };

    saveTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (id: string) => {
    const updated = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveTasks(updated);
  };

  const handleDeleteTask = (id: string) => {
    const updated = tasks.filter(t => t.id !== id);
    saveTasks(updated);
  };

  const handleResetDefaults = () => {
    if (!showConfirmReset) {
      setShowConfirmReset(true);
      setTimeout(() => setShowConfirmReset(false), 3000);
      return;
    }
    const initial: TaskItem[] = [
      { id: '1', title: 'Sinkronisasi Aplikasi Dapodik Lokal ke Pusat', completed: false, priority: 'high', category: 'Dapodik' },
      { id: '2', title: 'Verifikasi & Validasi NISN Siswa Baru di Verval PD', completed: true, priority: 'high', category: 'Verval' },
      { id: '3', title: 'Pelaporan Realisasi Tahap BOSP di Portal Online', completed: false, priority: 'high', category: 'Keuangan' },
      { id: '4', title: 'Cek Kelayakan Tunjangan Guru di INFO GTK', completed: false, priority: 'medium', category: 'GTK' },
    ];
    saveTasks(initial);
    setShowConfirmReset(false);
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const activeCount = tasks.filter(t => !t.completed).length;

  const handlePrintPDF = () => {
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

    const taskRows = tasks.map((task, idx) => {
      const priorityLabel = task.priority === 'high' ? 'PENTING' : task.priority === 'medium' ? 'SEDANG' : 'RENDAH';
      const statusLabel = task.completed ? 'SELESAI' : 'BELUM SELESAI';
      const statusColor = task.completed ? '#16a34a' : '#dc2626';
      return `
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding: 10px; font-size: 11px; text-align: center; font-family: monospace;">${idx + 1}</td>
          <td style="padding: 10px; font-size: 11px; font-weight: 500; color: #1e293b;">${task.title}</td>
          <td style="padding: 10px; font-size: 11px; color: #475569;">${task.category}</td>
          <td style="padding: 10px; font-size: 10px; font-weight: bold; text-align: center; color: ${task.priority === 'high' ? '#dc2626' : '#d97706'}">${priorityLabel}</td>
          <td style="padding: 10px; font-size: 10px; font-weight: bold; text-align: center; color: ${statusColor};">${statusLabel}</td>
        </tr>
      `;
    }).join('');

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Gagal membuka jendela cetak. Pastikan pop-up diizinkan di browser Anda.');
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Checklist Kerja - ${schoolName}</title>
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
            }
            .letterhead {
              display: flex;
              align-items: center;
              justify-content: space-between;
              border-bottom: 3px double #0f172a;
              padding-bottom: 12px;
              margin-bottom: 24px;
            }
            .lh-text {
              text-align: center;
              flex-grow: 1;
            }
            .lh-title-1 { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #475569; margin: 0; }
            .lh-title-2 { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #0f172a; margin: 2px 0 0 0; }
            .lh-title-3 { font-size: 15px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; color: #000; margin: 2px 0 0 0; }
            .lh-meta { font-size: 9px; font-family: monospace; color: #64748b; margin: 6px 0 0 0; }
            .doc-title {
              text-align: center;
              font-size: 14px;
              font-weight: 800;
              text-transform: uppercase;
              letter-spacing: 1px;
              margin: 20px 0 5px 0;
              text-decoration: underline;
            }
            .doc-subtitle {
              text-align: center;
              font-size: 10px;
              font-family: monospace;
              color: #64748b;
              margin-bottom: 30px;
            }
            .metadata-grid {
              display: grid;
              grid-template-columns: 150px 1fr;
              gap: 5px 15px;
              font-size: 11px;
              margin-bottom: 20px;
              background-color: #f8fafc;
              padding: 12px;
              border-radius: 8px;
              border: 1px solid #f1f5f9;
            }
            .meta-label { font-weight: bold; color: #475569; text-transform: uppercase; font-size: 9px; letter-spacing: 0.5px; }
            .meta-value { color: #0f172a; }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            th {
              background-color: #f1f5f9;
              border-bottom: 2px solid #cbd5e1;
              padding: 10px;
              font-size: 10px;
              font-weight: bold;
              text-transform: uppercase;
              color: #334155;
            }
            .signature-section {
              margin-top: 40px;
              display: flex;
              justify-content: space-between;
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

          <div class="doc-title">CHECKLIST AGENDA KERJA OPERATOR SEKOLAH</div>
          <div class="doc-subtitle">SINKRONISASI DAN PROGRESS DATA SATUAN PENDIDIKAN</div>

          <div class="metadata-grid">
            <span class="meta-label">Nama Operator:</span>
            <span class="meta-value">${operatorName}</span>
            <span class="meta-label">Satuan Pendidikan:</span>
            <span class="meta-value">${schoolName} (NPSN: ${npsn})</span>
            <span class="meta-label">Waktu Cetak Laporan:</span>
            <span class="meta-value">${dateStr}</span>
          </div>

          <table>
            <thead>
              <tr>
                <th style="width: 50px;">No</th>
                <th style="text-align: left;">Agenda Deskripsi Kerja</th>
                <th style="width: 120px; text-align: left;">Kategori</th>
                <th style="width: 100px;">Prioritas</th>
                <th style="width: 130px;">Status Kerja</th>
              </tr>
            </thead>
            <tbody>
              ${taskRows}
            </tbody>
          </table>

          <div class="signature-section">
            <div class="sig-box">
              <p>Mengetahui,</p>
              <p style="font-weight: bold; margin-top: 5px;">Kepala ${schoolName}</p>
              <div style="height: 60px;"></div>
              <p style="text-decoration: underline; font-weight: bold;">( .................................................. )</p>
              <p style="color: #64748b; font-size: 9px; font-family: monospace;">NIP. ..................................................</p>
            </div>
            <div class="sig-box">
              <p>Dibuat Oleh,</p>
              <p style="font-weight: bold; margin-top: 5px;">Operator Sekolah</p>
              <div style="height: 60px;"></div>
              <p style="text-decoration: underline; font-weight: bold;">${operatorName}</p>
              <p style="color: #64748b; font-size: 9px; font-family: monospace;">NPSN. ${npsn}</p>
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

  return (
    <div id="task-tracker" className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-50">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800 text-base">Checklist Kerja Operator</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full">
              {activeCount} Tertunda
            </span>
            <button
              onClick={handlePrintPDF}
              className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-lg transition duration-150 cursor-pointer shrink-0 border border-slate-200 bg-white flex items-center justify-center"
              title="Cetak Laporan Agenda Kerja (PDF)"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Tambah agenda tugas sekolah..."
            className="flex-1 px-3 py-1.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <select
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value as any)}
            className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-xl bg-slate-50 text-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="high">Tinggi</option>
            <option value="medium">Sedang</option>
            <option value="low">Rendah</option>
          </select>
          <button
            type="submit"
            className="p-1.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition cursor-pointer shrink-0"
            title="Tambah Tugas"
          >
            <Plus className="w-4 h-4" />
          </button>
        </form>

        {/* Filter Buttons */}
        <div className="flex items-center justify-between gap-2 mb-4 bg-slate-50 p-1 rounded-xl">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-1 text-[11px] font-semibold rounded-lg transition-all cursor-pointer ${
              filter === 'all' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Semua ({tasks.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`flex-1 py-1 text-[11px] font-semibold rounded-lg transition-all cursor-pointer ${
              filter === 'active' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Aktif ({tasks.filter(t => !t.completed).length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`flex-1 py-1 text-[11px] font-semibold rounded-lg transition-all cursor-pointer ${
              filter === 'completed' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Selesai ({tasks.filter(t => t.completed).length})
          </button>
        </div>

        {/* Tasks List */}
        <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs flex flex-col items-center gap-2">
              <Calendar className="w-8 h-8 text-slate-300" />
              <span>Tidak ada tugas yang sesuai filter</span>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-start justify-between gap-2 p-2.5 rounded-xl border transition-all ${
                  task.completed 
                    ? 'bg-slate-50/50 border-slate-100 opacity-65' 
                    : 'bg-white border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="flex items-start gap-2.5 flex-1 min-w-0">
                  <button
                    onClick={() => handleToggleTask(task.id)}
                    className="mt-0.5 text-slate-400 hover:text-blue-600 transition cursor-pointer shrink-0"
                  >
                    {task.completed ? (
                      <CheckSquare className="w-4 h-4 text-blue-600" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-300" />
                    )}
                  </button>
                  <div className="min-w-0">
                    <p className={`text-xs font-medium text-slate-700 leading-snug break-words ${task.completed ? 'line-through text-slate-400' : ''}`}>
                      {task.title}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                      <span className="text-[9px] px-1.5 py-0.2 bg-slate-100 text-slate-500 rounded">
                        {task.category}
                      </span>
                      <span className={`text-[9px] px-1.5 py-0.2 rounded font-medium flex items-center gap-0.5 ${
                        task.priority === 'high' ? 'bg-rose-50 text-rose-600' :
                        task.priority === 'medium' ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-500'
                      }`}>
                        {task.priority === 'high' ? 'Penting' : task.priority === 'medium' ? 'Sedang' : 'Rendah'}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="text-slate-300 hover:text-rose-500 p-1 hover:bg-rose-50 rounded-lg transition cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Preset Fast Actions */}
      <div className="mt-4 pt-3 border-t border-slate-50">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>Shortcut Template Tugas</span>
          <button 
            type="button" 
            onClick={handleResetDefaults}
            className={`text-[10px] transition flex items-center gap-0.5 normal-case cursor-pointer px-1.5 py-0.5 rounded ${
              showConfirmReset 
                ? 'bg-rose-50 text-rose-600 font-bold border border-rose-100 animate-pulse' 
                : 'text-slate-400 hover:text-blue-600 font-normal'
            }`}
          >
            <RefreshCw className="w-2.5 h-2.5" /> {showConfirmReset ? 'Yakin Reset?' : 'Reset Default'}
          </button>
        </h4>
        <div className="flex flex-wrap gap-1.5 max-h-[80px] overflow-y-auto">
          {PRESET_TASKS.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handleAddPreset(preset)}
              className="text-[10px] bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-700 px-2 py-1 rounded-lg transition border border-slate-100 hover:border-blue-100 font-medium flex items-center gap-0.5 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-2.5 h-2.5" /> {preset.category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
