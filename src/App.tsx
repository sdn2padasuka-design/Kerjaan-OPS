/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { TOOLS_DATA } from './data/tools';
import { SchoolProfile as ISchoolProfile, ToolItem } from './types';
import SchoolProfile from './components/SchoolProfile';
import ToolCard from './components/ToolCard';
import TaskTracker from './components/TaskTracker';
import DraftGenerator from './components/DraftGenerator';
import DapodikNews from './components/DapodikNews';
import { 
  Search, 
  Layers, 
  Sparkles, 
  Clock, 
  Star, 
  BookOpen, 
  CheckCircle, 
  Layout, 
  HelpCircle,
  FileText,
  Bookmark,
  ChevronRight,
  FolderOpen,
  Settings,
  Plus,
  Trash2,
  RefreshCw,
  X,
  Sliders,
  Globe,
  Server,
  Check
} from 'lucide-react';

export default function App() {
  const [time, setTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Load Tools from LocalStorage or fallback to default
  const [tools, setTools] = useState<ToolItem[]>(() => {
    const savedTools = localStorage.getItem('op_school_tools');
    if (savedTools) {
      try {
        return JSON.parse(savedTools);
      } catch (e) {
        console.error('Error loading tools from localStorage', e);
      }
    }
    return TOOLS_DATA;
  });

  // Load Favorites from LocalStorage or fallback to default
  const [favorites, setFavorites] = useState<string[]>(() => {
    const savedFavs = localStorage.getItem('op_school_favorites');
    if (savedFavs) {
      try {
        return JSON.parse(savedFavs);
      } catch (e) {
        console.error('Error loading favorites from localStorage', e);
      }
    }
    return ['dapodik', 'aplikasi-bosp', 'nomor-surat', 'data-siswa', 'google-drive'];
  });

  const [profile, setProfile] = useState<ISchoolProfile>({
    schoolName: 'SD Negeri Nusantara',
    npsn: '20198765',
    operatorName: 'Ahmad Mulyana',
    district: 'Kec. Lembang, Kab. Bandung Barat'
  });

  // Settings modal state
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<'add' | 'manage'>('add');

  // New Application Form States
  const [newAppName, setNewAppName] = useState('');
  const [newAppUrl, setNewAppUrl] = useState('');
  const [newAppCategory, setNewAppCategory] = useState<'core' | 'finance' | 'student' | 'academic' | 'staff'>('core');
  const [newAppDesc, setNewAppDesc] = useState('');
  const [newAppIcon, setNewAppIcon] = useState('Globe');
  const [newAppBadge, setNewAppBadge] = useState('');
  const [addError, setAddError] = useState('');
  const [addSuccess, setAddSuccess] = useState(false);

  // Search query in management list
  const [settingsSearchQuery, setSettingsSearchQuery] = useState('');

  // Update Clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Toggle Pinned/Favorite Status
  const handleToggleFavorite = (id: string) => {
    let updated: string[];
    if (favorites.includes(id)) {
      updated = favorites.filter(favId => favId !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    localStorage.setItem('op_school_favorites', JSON.stringify(updated));
  };

  // Add custom tool
  const handleAddTool = (e: React.FormEvent) => {
    e.preventDefault();
    setAddError('');
    setAddSuccess(false);

    if (!newAppName.trim()) {
      setAddError('Nama aplikasi harus diisi.');
      return;
    }
    if (!newAppUrl.trim()) {
      setAddError('URL/Link aplikasi harus diisi.');
      return;
    }

    // Auto-prefix URL
    let formattedUrl = newAppUrl.trim();
    if (!/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = 'https://' + formattedUrl;
    }

    const newId = 'custom-' + Date.now();
    const newTool: ToolItem = {
      id: newId,
      name: newAppName.trim(),
      url: formattedUrl,
      category: newAppCategory,
      description: newAppDesc.trim() || 'Aplikasi kustom yang ditambahkan oleh operator sekolah.',
      iconName: newAppIcon,
      badge: newAppBadge.trim() || undefined
    };

    const updated = [...tools, newTool];
    setTools(updated);
    localStorage.setItem('op_school_tools', JSON.stringify(updated));

    // Clear form fields
    setNewAppName('');
    setNewAppUrl('');
    setNewAppDesc('');
    setNewAppIcon('Globe');
    setNewAppBadge('');
    
    setAddSuccess(true);
    setTimeout(() => setAddSuccess(false), 3000);
  };

  // Delete tool
  const handleDeleteTool = (id: string) => {
    const updated = tools.filter(t => t.id !== id);
    setTools(updated);
    localStorage.setItem('op_school_tools', JSON.stringify(updated));
    
    // Also remove from favorites if favorited
    if (favorites.includes(id)) {
      const updatedFavs = favorites.filter(favId => favId !== id);
      setFavorites(updatedFavs);
      localStorage.setItem('op_school_favorites', JSON.stringify(updatedFavs));
    }
  };

  // Reset to default list of tools
  const handleResetDefault = () => {
    if (window.confirm('Apakah Anda yakin ingin mengatur ulang semua daftar aplikasi kembali ke bawaan sistem? Semua aplikasi kustom yang telah Anda tambahkan akan terhapus.')) {
      setTools(TOOLS_DATA);
      localStorage.setItem('op_school_tools', JSON.stringify(TOOLS_DATA));
      const defaultPins = ['dapodik', 'aplikasi-bosp', 'nomor-surat', 'data-siswa', 'google-drive'];
      setFavorites(defaultPins);
      localStorage.setItem('op_school_favorites', JSON.stringify(defaultPins));
    }
  };

  // Categories metadata for filters
  const CATEGORIES = [
    { id: 'all', label: 'Semua Portal', count: tools.length, color: 'border-slate-300' },
    { id: 'core', label: 'Data Pokok (Dapodik)', count: tools.filter(t => t.category === 'core').length, color: 'border-indigo-400 text-indigo-700 bg-indigo-50/50' },
    { id: 'finance', label: 'Keuangan & Sarpras', count: tools.filter(t => t.category === 'finance').length, color: 'border-emerald-400 text-emerald-700 bg-emerald-50/50' },
    { id: 'student', label: 'Kesiswaan & Alumni', count: tools.filter(t => t.category === 'student').length, color: 'border-violet-400 text-violet-700 bg-violet-50/50' },
    { id: 'academic', label: 'Persuratan & Akademik', count: tools.filter(t => t.category === 'academic').length, color: 'border-amber-400 text-amber-700 bg-amber-50/50' },
    { id: 'staff', label: 'Pendidik & Kepegawaian', count: tools.filter(t => t.category === 'staff').length, color: 'border-rose-400 text-rose-700 bg-rose-50/50' }
  ];

  // Search and Category Filtering Logic
  const filteredTools = tools.filter(tool => {
    const matchesSearch = 
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.url.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Get list of favorited tools
  const favoriteTools = tools.filter(tool => favorites.includes(tool.id));

  // Clock formatter
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB';
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans">
      
      {/* Upper Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-xs backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-display font-bold text-lg shadow-sm shadow-blue-200">
              SPO
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-800 tracking-tight font-display">Imah OPS</h1>
              <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">Portal Pusat Kendali Kerja Sekolah</p>
            </div>
          </div>

          {/* Google Drive Quick Access & Clock */}
          <div className="flex items-center gap-3">
            <a
              href="https://drive.google.com/drive/folders/1WtHG3Fus4I3c0brLqcdC2qfMeFlZeIPw?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-amber-50 border border-amber-100 hover:bg-amber-100 hover:border-amber-200 text-amber-800 hover:text-amber-900 px-3.5 py-1.5 rounded-xl text-xs font-semibold shadow-xs transition duration-150 cursor-pointer"
              title="Akses Langsung Folder Google Drive Operator Sekolah"
            >
              <FolderOpen className="w-3.5 h-3.5 text-amber-600" />
              <span className="hidden xs:inline">Buka Google Drive</span>
            </a>

            {/* Dynamic Interactive Clock */}
            <div className="hidden sm:flex items-center gap-3 bg-slate-50 border border-slate-100 px-4 py-1.5 rounded-xl text-slate-600 shadow-xs">
              <Clock className="w-4 h-4 text-blue-500 animate-pulse" />
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 font-mono uppercase leading-none">{formatDate(time)}</p>
                <p className="text-xs font-bold text-slate-700 font-mono leading-none mt-1">{formatTime(time)}</p>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Welcome Section & School Profile Configurator side-by-side with Dapodik News */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-fade-in">
          <div className="lg:col-span-8">
            <SchoolProfile onProfileChange={(p) => setProfile(p)} />
          </div>
          <div className="lg:col-span-4">
            <DapodikNews />
          </div>
        </div>

        {/* Row for Favorites & Task Tracker side-by-side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Dynamic Favorites / Pinned Applications Grid */}
          <section id="favorites-section" className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 shadow-xs p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-amber-50 text-amber-500 rounded-lg">
                  <Star className="w-4 h-4" fill="currentColor" />
                </div>
                <h2 className="font-bold text-slate-800 text-base font-display">Aplikasi Favorit & Akses Cepat</h2>
                <span className="text-xs text-slate-400 ml-2">(Sematkan untuk akses instan)</span>
              </div>

              {favoriteTools.length === 0 ? (
                <div className="border border-dashed border-slate-200 rounded-xl p-8 text-center text-slate-400 text-sm flex flex-col items-center justify-center gap-2 min-h-[220px] justify-center h-full">
                  <Bookmark className="w-8 h-8 text-slate-300" />
                  <span>Belum ada aplikasi yang difavoritkan. Klik tombol bintang <Star className="w-3.5 h-3.5 inline mx-0.5" /> di bawah ini untuk menyematkan aplikasi kerja harian Anda.</span>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {favoriteTools.map(tool => (
                    <div 
                      key={`fav-${tool.id}`} 
                      className="bg-slate-50/50 border border-slate-100 rounded-xl p-3.5 flex items-center justify-between hover:border-blue-100 hover:bg-blue-50/20 transition-all group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="p-2 bg-white border border-slate-100 rounded-lg text-slate-600 shrink-0">
                          <Sparkles className="w-4 h-4 text-blue-500" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-800 text-xs truncate">{tool.name}</h4>
                          <p className="text-[9px] text-slate-400 font-mono truncate" title={tool.url}>{tool.url.replace(/^https?:\/\//, '')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0 ml-2">
                        <button
                          onClick={() => handleToggleFavorite(tool.id)}
                          className="text-amber-400 hover:text-slate-300 p-1 rounded-lg hover:bg-white transition cursor-pointer"
                          title="Hapus dari Akses Cepat"
                        >
                          <Star className="w-3.5 h-3.5" fill="currentColor" />
                        </button>
                        <a
                          href={tool.url}
                          target="_blank"
                          referrerPolicy="no-referrer"
                          rel="noopener noreferrer"
                          className="p-1 bg-white border border-slate-100 hover:bg-slate-900 hover:text-white rounded-lg transition text-slate-500 shadow-2xs"
                          title="Buka Aplikasi"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Daily Operational Task Tracker Widget */}
          <div id="widget-task-tracker" className="lg:col-span-5 h-full">
            <TaskTracker schoolProfile={profile} />
          </div>

        </div>

        {/* Main Content Workspace Layout: left column for widgets, right column for tools */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT PANEL: 4 columns in lg screen for Workspace Widgets */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* Quick Announcement Draft Writer */}
            <div id="widget-draft-generator">
              <DraftGenerator schoolProfile={profile} />
            </div>

          </aside>

          {/* RIGHT PANEL: 8 columns in lg screen for Tools Center */}
          <section className="lg:col-span-8 space-y-6">
            
            {/* Filter and Search controls */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 space-y-4">
              
              {/* Search input and settings */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Layout className="w-5 h-5 text-blue-600" />
                  <h2 className="font-bold text-slate-800 text-base font-display">Semua Aplikasi Kerja ({filteredTools.length} Portal)</h2>
                </div>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <button
                    id="btn-open-app-settings"
                    type="button"
                    onClick={() => {
                      setIsSettingsOpen(true);
                      setSettingsTab('add');
                    }}
                    className="flex items-center justify-center gap-1.5 px-3.5 py-2 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-slate-700 hover:text-blue-700 rounded-xl text-xs font-bold transition duration-150 cursor-pointer shadow-2xs"
                    title="Atur, tambah, atau hapus daftar aplikasi kerja"
                  >
                    <Settings className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
                    <span>Kelola Aplikasi</span>
                  </button>

                  <div className="relative w-full sm:w-60">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari Dapodik, BOSP, Surat..."
                      className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50/50"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 cursor-pointer font-bold"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Categorization Filter Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1.5 border-t border-slate-50">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                      selectedCategory === cat.id
                        ? 'bg-blue-600 border-blue-600 text-white shadow-xs scale-102'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      selectedCategory === cat.id
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>

            </div>

            {/* Applications Cards Grid */}
            {filteredTools.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-400 text-sm flex flex-col items-center justify-center gap-3">
                <div className="p-3 bg-slate-50 text-slate-400 rounded-full">
                  <Search className="w-8 h-8" />
                </div>
                <div>
                  <p className="font-bold text-slate-700">Aplikasi tidak ditemukan</p>
                  <p className="text-xs text-slate-400 mt-1">Tidak ada hasil pencarian untuk "{searchQuery}". Silakan periksa kembali kata kunci atau kategori filter Anda.</p>
                </div>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-2 px-4 py-2 text-xs font-semibold bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-xl transition cursor-pointer"
                >
                  Reset Semua Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
                {filteredTools.map(tool => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    isFavorite={favorites.includes(tool.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            )}

            {/* Useful FAQ Footer Tip */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-slate-400 mt-0.5 shrink-0" />
              <div className="text-xs text-slate-500 leading-relaxed">
                <span className="font-semibold text-slate-700">Tips Kerja Cepat Operator:</span> Beberapa tautan di atas mengarah ke pangkalan data resmi Kemendikdasmen atau portal daerah khusus Jawa Barat (KBB). Pastikan browser Anda mengizinkan jendela pop-up demi kelancaran membuka tab baru satuan kerja.
              </div>
            </div>

          </section>

        </div>

      </main>

      {/* Elegant Bento Status Bar and Footer */}
      <footer id="bento-footer" className="mt-auto bg-slate-900 text-slate-300 font-mono">
        {/* Status Bar */}
        <div className="bg-slate-800 px-6 py-3 border-t border-slate-700 text-xs flex flex-wrap justify-between items-center gap-2 max-w-7xl mx-auto rounded-t-xl sm:rounded-t-2xl shadow-inner">
          <div className="flex items-center gap-2">
            <span>Server Status:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
              Online
            </span>
            <span className="text-slate-500">|</span>
            <span>Last Sync: 10 mins ago</span>
          </div>
          <div>Versi Aplikasi 2.4.0-Build</div>
        </div>
        
        {/* Main Footer Info */}
        <div className="bg-slate-950 border-t border-slate-800/80 py-5 text-center text-[10px] text-slate-500">
          <div className="max-w-7xl mx-auto px-4">
            <p>© 2026 Portal SatuPintu Operator • Dikembangkan Terintegrasi demi Produktivitas Operator Sekolah Indonesia</p>
          </div>
        </div>
      </footer>

      {/* Settings Modal: Kelola Aplikasi */}
      {isSettingsOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 w-full max-w-2xl overflow-hidden relative flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800">
                    Pengaturan & Kelola Daftar Aplikasi
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Tambah portal baru atau hapus aplikasi kustom dari pangkalan data lokal
                  </p>
                </div>
              </div>
              <button
                id="btn-close-app-settings"
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex border-b border-slate-100 bg-slate-50/30 px-4">
              <button
                type="button"
                onClick={() => setSettingsTab('add')}
                className={`px-4 py-3 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-2 ${
                  settingsTab === 'add'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Plus className="w-4 h-4" />
                Tambah Aplikasi Baru
              </button>
              <button
                type="button"
                onClick={() => setSettingsTab('manage')}
                className={`px-4 py-3 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-2 ${
                  settingsTab === 'manage'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Sliders className="w-4 h-4" />
                Daftar Aplikasi Aktif ({tools.length})
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              {settingsTab === 'add' ? (
                <form onSubmit={handleAddTool} className="space-y-4 animate-fade-in">
                  
                  {addSuccess && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Aplikasi berhasil ditambahkan ke dalam daftar portal kerja!</span>
                    </div>
                  )}

                  {addError && (
                    <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold rounded-xl flex items-center gap-2">
                      <X className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{addError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Nama Aplikasi <span className="text-rose-500">*</span></label>
                      <input
                        type="text"
                        value={newAppName}
                        onChange={(e) => setNewAppName(e.target.value)}
                        placeholder="Contoh: Portal Jabar Juara, Siskeudes"
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">URL / Link Tautan <span className="text-rose-500">*</span></label>
                      <input
                        type="text"
                        value={newAppUrl}
                        onChange={(e) => setNewAppUrl(e.target.value)}
                        placeholder="Contoh: https://portal.jabarprov.go.id"
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono bg-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Kategori Aplikasi</label>
                      <select
                        value={newAppCategory}
                        onChange={(e) => setNewAppCategory(e.target.value as any)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                      >
                        <option value="core">Data Pokok (Dapodik)</option>
                        <option value="finance">Keuangan & Sarpras</option>
                        <option value="student">Kesiswaan & Alumni</option>
                        <option value="academic">Persuratan & Akademik</option>
                        <option value="staff">Pendidik & Kepegawaian</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Ikon Representasi</label>
                      <select
                        value={newAppIcon}
                        onChange={(e) => setNewAppIcon(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white font-mono"
                      >
                        <option value="Globe">Globe (Web Portal)</option>
                        <option value="Server">Server (Aplikasi Lokal)</option>
                        <option value="Users">Users (Kesiswaan)</option>
                        <option value="Wallet">Wallet (Keuangan)</option>
                        <option value="FileText">FileText (Dokumen)</option>
                        <option value="Briefcase">Briefcase (Kepegawaian)</option>
                        <option value="Sparkles">Sparkles (AI/Smart)</option>
                        <option value="LayoutDashboard">Dashboard</option>
                        <option value="Award">Award (Ijazah/Sertifikat)</option>
                        <option value="FolderOpen">FolderOpen (Penyimpanan)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Label Badge Singkat (Opsional)</label>
                      <input
                        type="text"
                        value={newAppBadge}
                        onChange={(e) => setNewAppBadge(e.target.value)}
                        placeholder="Contoh: Online, Lokal, Pusat"
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">Deskripsi Ringkas Aplikasi</label>
                    <textarea
                      value={newAppDesc}
                      onChange={(e) => setNewAppDesc(e.target.value)}
                      placeholder="Tulis penjelasan singkat mengenai fungsi atau kegunaan utama portal aplikasi ini..."
                      rows={3}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none bg-white"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      id="btn-save-custom-app"
                      type="submit"
                      className="px-5 py-2.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center gap-1.5 shadow-md hover:shadow-blue-100 transition duration-150 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Simpan & Pasang Aplikasi
                    </button>
                  </div>

                </form>
              ) : (
                <div className="space-y-4 animate-fade-in">
                  
                  {/* Search inside settings */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={settingsSearchQuery}
                      onChange={(e) => setSettingsSearchQuery(e.target.value)}
                      placeholder="Cari aplikasi yang ingin dihapus..."
                      className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50/50"
                    />
                  </div>

                  {/* Tools list inside settings */}
                  <div className="border border-slate-100 rounded-xl divide-y divide-slate-100 max-h-[300px] overflow-y-auto">
                    {tools
                      .filter(t => t.name.toLowerCase().includes(settingsSearchQuery.toLowerCase()))
                      .map(tool => (
                        <div key={`manage-${tool.id}`} className="p-3.5 flex items-center justify-between hover:bg-slate-50 transition">
                          <div className="min-w-0 pr-4">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-bold text-slate-800 text-xs truncate">{tool.name}</h4>
                              <span className="text-[9px] px-1.5 py-0.2 bg-slate-100 text-slate-500 rounded-md uppercase font-semibold">
                                {tool.category === 'core' ? 'Dapodik' :
                                 tool.category === 'finance' ? 'Keuangan' :
                                 tool.category === 'student' ? 'Kesiswaan' :
                                 tool.category === 'academic' ? 'Persuratan' : 'Kepegawaian'}
                              </span>
                              {tool.id.startsWith('custom-') && (
                                <span className="text-[9px] px-1.5 py-0.2 bg-blue-50 text-blue-600 rounded-md font-bold">Kustom</span>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-400 truncate mt-0.5 font-mono">{tool.url}</p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDeleteTool(tool.id)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition shrink-0 cursor-pointer"
                            title="Hapus aplikasi dari portal"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                    ))}

                    {tools.filter(t => t.name.toLowerCase().includes(settingsSearchQuery.toLowerCase())).length === 0 && (
                      <div className="p-8 text-center text-slate-400 text-xs">
                        Aplikasi tidak ditemukan dalam pencarian.
                      </div>
                    )}
                  </div>

                  {/* Reset Defaults button */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
                    <p className="text-[10px] text-slate-400 leading-normal max-w-sm">
                      Menghapus aplikasi akan membersihkannya dari list portal harian Anda. Anda dapat mengatur ulang seluruh sistem jika terjadi kesalahan.
                    </p>
                    <button
                      id="btn-reset-default-apps"
                      type="button"
                      onClick={handleResetDefault}
                      className="px-3.5 py-2 text-xs font-bold text-rose-600 hover:text-white hover:bg-rose-600 border border-rose-100 hover:border-rose-600 rounded-xl transition duration-150 cursor-pointer flex items-center gap-1.5 shrink-0"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Atur Ulang Bawaan
                    </button>
                  </div>

                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end">
              <button
                id="btn-close-settings-modal"
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="px-5 py-2 text-xs font-bold bg-slate-800 hover:bg-slate-900 text-white rounded-xl shadow-xs transition"
              >
                Selesai
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
