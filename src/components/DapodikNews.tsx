/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Newspaper, ExternalLink, Calendar, ChevronDown, Bell, Check } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: 'Rilis' | 'Pemberitahuan' | 'Imbauan' | 'Info';
  summary: string;
  url: string;
}

export default function DapodikNews() {
  const newsList: NewsItem[] = [
    {
      id: '1',
      title: 'Rilis Aplikasi Dapodik Versi Terbaru Semester Ganjil TA 2026/2027',
      date: '15 Juli 2026',
      category: 'Rilis',
      summary: 'Pembaruan aplikasi lokal untuk pemutakhiran data peserta didik baru tingkat Sekolah Dasar (SD), pembagian rombongan belajar (rombel), serta validasi keaktifan PTK untuk sinkronisasi semester ganjil.',
      url: 'https://dapo.kemendikdasmen.go.id/'
    },
    {
      id: '2',
      title: 'Pemeliharaan Server Terpusat Single Sign-On (SSO) Datadik',
      date: '10 Juli 2026',
      category: 'Pemberitahuan',
      summary: 'Informasi downtime berkala untuk pemeliharaan pangkalan data dan server SSO login Verval PD serta Verval PTK. Harap melakukan sinkronisasi di luar jam pemeliharaan.',
      url: 'https://dapo.kemendikdasmen.go.id/'
    },
    {
      id: '3',
      title: 'Batas Waktu Sinkronisasi Penyaluran Dana BOS Tahap Berikutnya',
      date: '02 Juli 2026',
      category: 'Imbauan',
      summary: 'Diimbau kepada seluruh operator satuan pendidikan untuk segera melakukan verifikasi jumlah siswa riil sebelum tenggat waktu sinkronisasi nasional guna kelancaran penyaluran dana BOS.',
      url: 'https://dapo.kemendikdasmen.go.id/'
    }
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('1');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const selectedNews = newsList.find(news => news.id === selectedId) || newsList[0];

  return (
    <div id="dapodik-news" className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 flex flex-col h-full justify-between min-h-[320px]">
      <div className="relative">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-50">
          <div className="flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-slate-800 text-base">Kabar Dapodik Terkini</h3>
          </div>
          <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-50 text-indigo-600 rounded-full flex items-center gap-1 animate-pulse">
            <Bell className="w-3 h-3" /> Resmi
          </span>
        </div>

        <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
          Pilih berita atau pengumuman dari kementerian melalui menu pilihan di bawah ini:
        </p>

        {/* Custom Dropdown Selector */}
        <div ref={dropdownRef} className="relative z-30 mb-4">
          <button
            id="news-dropdown-toggle"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl px-4 py-2.5 text-left text-xs font-semibold text-slate-700 flex items-center justify-between transition cursor-pointer"
          >
            <span className="truncate pr-2">{selectedNews.title}</span>
            <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          {isOpen && (
            <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-200/80 rounded-xl shadow-lg py-1 max-h-60 overflow-y-auto animate-fade-in">
              {newsList.map((news) => (
                <button
                  key={news.id}
                  onClick={() => {
                    setSelectedId(news.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-xs flex items-start gap-2.5 transition cursor-pointer ${
                    news.id === selectedId
                      ? 'bg-indigo-50/50 text-indigo-700 font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded mt-0.5 shrink-0 ${
                    news.category === 'Rilis' ? 'bg-emerald-50 text-emerald-600' :
                    news.category === 'Pemberitahuan' ? 'bg-amber-50 text-amber-600' :
                    news.category === 'Imbauan' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {news.category}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-semibold">{news.title}</p>
                    <p className="text-[9px] text-slate-400 font-mono mt-0.5">{news.date}</p>
                  </div>
                  {news.id === selectedId && (
                    <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-1" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Selected News Detail Card */}
        <div className="bg-slate-50/60 border border-slate-100 rounded-xl p-4 transition-all duration-300">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
              selectedNews.category === 'Rilis' ? 'bg-emerald-50 text-emerald-600' :
              selectedNews.category === 'Pemberitahuan' ? 'bg-amber-50 text-amber-600' :
              selectedNews.category === 'Imbauan' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-600'
            }`}>
              {selectedNews.category}
            </span>
            <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {selectedNews.date}
            </span>
          </div>
          <h4 className="font-bold text-xs text-slate-800 leading-snug mb-2">
            {selectedNews.title}
          </h4>
          <p className="text-[11px] text-slate-500 leading-relaxed text-justify">
            {selectedNews.summary}
          </p>
        </div>
      </div>

      {/* Footer link to official site */}
      <div className="mt-5 pt-3.5 border-t border-slate-50">
        <a
          id="btn-visit-dapo"
          href={selectedNews.url}
          target="_blank"
          rel="noopener noreferrer"
          referrerPolicy="no-referrer"
          className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition duration-150 cursor-pointer text-center"
        >
          <span>Kunjungi Portal Utama Dapodikdasmen</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
