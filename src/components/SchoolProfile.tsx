/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SchoolProfile as ISchoolProfile } from '../types';
import { Edit2, Save, School, User, Hash, MapPin, X, Image as ImageIcon, Mail, FileText, Check, CheckCircle2 } from 'lucide-react';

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

interface SchoolProfileProps {
  onProfileChange?: (profile: ISchoolProfile) => void;
}

export default function SchoolProfile({ onProfileChange }: SchoolProfileProps) {
  const [profile, setProfile] = useState<ISchoolProfile>({
    schoolName: 'SD Negeri Nusantara',
    npsn: '20198765',
    operatorName: 'Ahmad Mulyana',
    district: 'Kec. Lembang, Kab. Bandung Barat',
    logoUrl: 'https://drive.google.com/file/d/1RKrQMVX-taqKd6oENe_YUGbpe0XST4C8/view?usp=drive_link',
    kopHeader1: 'PEMERINTAH KABUPATEN / KOTA ADMINISTRASI',
    kopHeader2: 'DINAS PENDIDIKAN DAN KEBUDAYAAN',
    kopEmail: 'info@sekolah.sch.id',
    kopRightLogo: 'https://drive.google.com/file/d/1NqdBA47chwWajBie9KQ0CSy4eYK4qPdp/view?usp=sharing'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'profil' | 'kop'>('profil');
  const [tempProfile, setTempProfile] = useState<ISchoolProfile>({ ...profile });
  const [imgErrorLeft, setImgErrorLeft] = useState(false);
  const [imgErrorRight, setImgErrorRight] = useState(false);
  const [tempImgErrorLeft, setTempImgErrorLeft] = useState(false);
  const [tempImgErrorRight, setTempImgErrorRight] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('op_school_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Backfill defaults if missing
        const backfilled: ISchoolProfile = {
          schoolName: parsed.schoolName || 'SD Negeri Nusantara',
          npsn: parsed.npsn || '20198765',
          operatorName: parsed.operatorName || 'Ahmad Mulyana',
          district: parsed.district || 'Kec. Lembang, Kab. Bandung Barat',
          logoUrl: parsed.logoUrl || 'https://drive.google.com/file/d/1RKrQMVX-taqKd6oENe_YUGbpe0XST4C8/view?usp=drive_link',
          kopHeader1: parsed.kopHeader1 || 'PEMERINTAH KABUPATEN / KOTA ADMINISTRASI',
          kopHeader2: parsed.kopHeader2 || 'DINAS PENDIDIKAN DAN KEBUDAYAAN',
          kopEmail: parsed.kopEmail || 'info@sekolah.sch.id',
          kopRightLogo: parsed.kopRightLogo || 'https://drive.google.com/file/d/1NqdBA47chwWajBie9KQ0CSy4eYK4qPdp/view?usp=sharing'
        };
        setProfile(backfilled);
        setTempProfile(backfilled);
        if (onProfileChange) onProfileChange(backfilled);
      } catch (e) {
        console.error('Error parsing school profile', e);
      }
    } else {
      localStorage.setItem('op_school_profile', JSON.stringify(profile));
    }
  }, []);

  const handleSave = () => {
    setProfile(tempProfile);
    setImgErrorLeft(false);
    setImgErrorRight(false);
    localStorage.setItem('op_school_profile', JSON.stringify(tempProfile));
    setIsEditing(false);
    if (onProfileChange) onProfileChange(tempProfile);
  };

  const resolvedLogoUrl = getDirectLogoUrl(profile.logoUrl);
  const resolvedRightLogoUrl = getDirectLogoUrl(profile.kopRightLogo || 'https://drive.google.com/file/d/1NqdBA47chwWajBie9KQ0CSy4eYK4qPdp/view?usp=sharing');

  const tempResolvedLogoUrl = getDirectLogoUrl(tempProfile.logoUrl);
  const tempResolvedRightLogoUrl = getDirectLogoUrl(tempProfile.kopRightLogo || 'https://drive.google.com/file/d/1NqdBA47chwWajBie9KQ0CSy4eYK4qPdp/view?usp=sharing');

  return (
    <div id="school-profile-container" className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 relative overflow-hidden h-full flex flex-col justify-between min-h-[320px]">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/40 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>

      <div className="flex flex-col gap-5 w-full">
        {/* School Info */}
        <div className="flex items-start gap-4">
          <div className="p-1.5 bg-blue-50/50 border border-blue-100 rounded-2xl shrink-0 w-20 h-20 flex items-center justify-center overflow-hidden shadow-xs">
            {resolvedLogoUrl && !imgErrorLeft ? (
              <img
                src={resolvedLogoUrl}
                alt="Logo Sekolah"
                referrerPolicy="no-referrer"
                onError={() => setImgErrorLeft(true)}
                className="w-full h-full object-contain rounded-xl"
              />
            ) : (
              <School className="w-10 h-10 text-indigo-600" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-indigo-50 text-indigo-600 rounded-md">
                Profil Satuan Pendidikan
              </span>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-600 rounded-md flex items-center gap-1">
                <Hash className="w-3 h-3" /> NPSN: {profile.npsn}
              </span>
            </div>
            <h2 className="text-lg md:text-xl font-bold text-slate-800 tracking-tight leading-snug truncate">{profile.schoolName}</h2>
            <p className="text-slate-500 text-xs mt-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" /> <span className="truncate">{profile.district}</span>
            </p>
            <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl w-fit">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span>Operator: <strong className="text-slate-700">{profile.operatorName}</strong></span>
            </div>
          </div>
        </div>

        {/* Letterhead Preview Section placed underneath */}
        <div className="border-t border-slate-100 pt-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-indigo-500" /> Pratinjau Kop Surat Resmi
          </p>
          
          <div className="bg-slate-50/50 border border-slate-200/60 rounded-xl p-4 flex flex-col justify-center relative overflow-hidden select-none hover:bg-slate-50 transition shadow-2xs">
            <div className="flex items-center justify-between gap-4 pb-2 border-b-2 border-double border-slate-800">
              {/* Left Logo (School) */}
              <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center overflow-hidden">
                {resolvedLogoUrl && !imgErrorLeft ? (
                  <img src={resolvedLogoUrl} className="max-w-full max-h-full object-contain" alt="Logo Kiri" />
                ) : (
                  <School className="w-6 h-6 text-slate-600" />
                )}
              </div>

              {/* Central Text */}
              <div className="flex-1 text-center min-w-0">
                <p className="text-[9px] font-bold text-slate-700 leading-none uppercase tracking-wide truncate">
                  {profile.kopHeader1 || 'PEMERINTAH KABUPATEN / KOTA ADMINISTRASI'}
                </p>
                <p className="text-[10px] font-extrabold text-slate-800 leading-none mt-1 uppercase tracking-wide truncate">
                  {profile.kopHeader2 || 'DINAS PENDIDIKAN DAN KEBUDAYAAN'}
                </p>
                <p className="text-[11px] font-black text-slate-900 leading-none mt-1 uppercase tracking-wide truncate">
                  {profile.schoolName}
                </p>
                <p className="text-[8px] text-slate-500 leading-none mt-1.5 font-mono truncate">
                  NPSN: {profile.npsn} | Wilayah: {profile.district} | Email: {profile.kopEmail || 'info@sekolah.sch.id'}
                </p>
              </div>

              {/* Right Logo (Kemendikbud) */}
              <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center overflow-hidden">
                {resolvedRightLogoUrl && !imgErrorRight ? (
                  <img src={resolvedRightLogoUrl} className="max-w-full max-h-full object-contain" alt="Logo Kanan" />
                ) : (
                  <div className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center text-[6px] font-bold text-slate-500">KD</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER SECTION: System Status & Action Button */}
      <div className="mt-5 pt-3 border-t border-slate-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </div>
          <span>Sistem Kop Surat: <strong className="text-slate-700">Dua Sisi Aktif</strong></span>
        </div>

        <button
          id="btn-edit-profile"
          type="button"
          onClick={() => {
            setTempProfile({ ...profile });
            setTempImgErrorLeft(false);
            setTempImgErrorRight(false);
            setIsEditing(true);
            setActiveTab('profil');
          }}
          className="flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold text-indigo-600 hover:text-white bg-indigo-50 hover:bg-indigo-600 border border-indigo-100 hover:border-indigo-600 rounded-xl transition duration-150 ease-in-out cursor-pointer self-stretch sm:self-auto shadow-2xs"
        >
          <Edit2 className="w-3.5 h-3.5" />
          Ubah Profil & Kop Surat
        </button>
      </div>

      {/* Unified Modals: Profil & Kop Surat */}
      {isEditing && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 w-full max-w-xl overflow-hidden relative flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                  <School className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800">
                    Konfigurasi Profil & Kop Surat Dinas
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Sesuaikan identitas operasional sekolah dan format kop surat resmi
                  </p>
                </div>
              </div>
              <button
                id="btn-close-edit-profile"
                type="button"
                onClick={() => setIsEditing(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-50 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs Selector */}
            <div className="flex border-b border-slate-100 bg-slate-50/50 px-4">
              <button
                type="button"
                onClick={() => setActiveTab('profil')}
                className={`px-4 py-3 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-2 ${
                  activeTab === 'profil'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <School className="w-4 h-4" />
                1. Profil Sekolah & Operator
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('kop')}
                className={`px-4 py-3 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-2 ${
                  activeTab === 'kop'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <FileText className="w-4 h-4" />
                2. Format Kop Surat Resmi
              </button>
            </div>

            {/* Scrollable Form Content */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1">
              
              {activeTab === 'profil' && (
                <div className="space-y-4 animate-fade-in">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">Nama Satuan Pendidikan (Sekolah)</label>
                    <input
                      type="text"
                      value={tempProfile.schoolName}
                      onChange={(e) => setTempProfile({ ...tempProfile, schoolName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Contoh: SD Negeri Nusantara"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Nomor NPSN Sekolah</label>
                      <input
                        type="text"
                        value={tempProfile.npsn}
                        onChange={(e) => setTempProfile({ ...tempProfile, npsn: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="Contoh: 20198765"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Nama Operator Sekolah</label>
                      <input
                        type="text"
                        value={tempProfile.operatorName}
                        onChange={(e) => setTempProfile({ ...tempProfile, operatorName: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="Contoh: Ahmad Mulyana"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">Wilayah / Kabupaten / Kecamatan</label>
                    <input
                      type="text"
                      value={tempProfile.district}
                      onChange={(e) => setTempProfile({ ...tempProfile, district: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Contoh: Kec. Lembang, Kab. Bandung Barat"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">URL Logo Kiri (Logo Sekolah / Instansi)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={tempProfile.logoUrl || ''}
                        onChange={(e) => setTempProfile({ ...tempProfile, logoUrl: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono"
                        placeholder="URL Google Drive / https://"
                      />
                      <div className="w-9 h-9 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                        {tempResolvedLogoUrl && !tempImgErrorLeft ? (
                          <img
                            src={tempResolvedLogoUrl}
                            referrerPolicy="no-referrer"
                            onError={() => setTempImgErrorLeft(true)}
                            className="w-full h-full object-contain"
                            alt=""
                          />
                        ) : (
                          <School className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">
                      Mendukung link berbagi Google Drive publik biasa. Sistem akan mengonversinya secara otomatis.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'kop' && (
                <div className="space-y-4 animate-fade-in">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">Baris Header Kop 1 (Nama Pemerintah)</label>
                    <input
                      type="text"
                      value={tempProfile.kopHeader1 || ''}
                      onChange={(e) => setTempProfile({ ...tempProfile, kopHeader1: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 uppercase font-semibold"
                      placeholder="Contoh: PEMERINTAH KABUPATEN / KOTA ADMINISTRASI"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">Baris Header Kop 2 (Nama Dinas)</label>
                    <input
                      type="text"
                      value={tempProfile.kopHeader2 || ''}
                      onChange={(e) => setTempProfile({ ...tempProfile, kopHeader2: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 uppercase font-semibold"
                      placeholder="Contoh: DINAS PENDIDIKAN DAN KEBUDAYAAN"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Email Kontak Kop Surat</label>
                      <input
                        type="email"
                        value={tempProfile.kopEmail || ''}
                        onChange={(e) => setTempProfile({ ...tempProfile, kopEmail: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono"
                        placeholder="Contoh: info@sekolah.sch.id"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">NPSN (Untuk Kop)</label>
                      <input
                        type="text"
                        value={tempProfile.npsn}
                        disabled
                        className="w-full px-3 py-2 border border-slate-200 bg-slate-50 text-slate-400 rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">URL Logo Kanan (Default: Tut Wuri Handayani / Kementerian)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={tempProfile.kopRightLogo || ''}
                        onChange={(e) => setTempProfile({ ...tempProfile, kopRightLogo: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono text-[11px]"
                        placeholder="https://drive.google.com/file/d/..."
                      />
                      <div className="w-9 h-9 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                        {tempResolvedRightLogoUrl && !tempImgErrorRight ? (
                          <img
                            src={tempResolvedRightLogoUrl}
                            referrerPolicy="no-referrer"
                            onError={() => setTempImgErrorRight(true)}
                            className="w-full h-full object-contain"
                            alt=""
                          />
                        ) : (
                          <div className="text-[8px] font-bold text-slate-400">Kemdikbud</div>
                        )}
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">
                      Default menggunakan logo Kemendikbud resmi yang Anda bagikan. Ubah link ini jika ingin menggantinya.
                    </p>
                  </div>

                  {/* Real-time Miniature Preview inside form */}
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Pratinjau Desain Kop Surat:</p>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-center relative select-none">
                      <div className="flex items-start justify-between gap-2 pb-1.5 border-b-[2px] border-double border-slate-800">
                        {/* Left Logo (School) */}
                        <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center overflow-hidden">
                          {tempResolvedLogoUrl && !tempImgErrorLeft ? (
                            <img src={tempResolvedLogoUrl} className="max-w-full max-h-full object-contain" alt="" />
                          ) : (
                            <School className="w-5 h-5 text-slate-600" />
                          )}
                        </div>

                        {/* Central Text */}
                        <div className="flex-1 text-center min-w-0">
                          <p className="text-[6px] font-bold text-slate-600 leading-none uppercase truncate">
                            {tempProfile.kopHeader1 || 'PEMERINTAH KABUPATEN / KOTA ADMINISTRASI'}
                          </p>
                          <p className="text-[7px] font-extrabold text-slate-800 leading-none mt-0.5 uppercase truncate">
                            {tempProfile.kopHeader2 || 'DINAS PENDIDIKAN DAN KEBUDAYAAN'}
                          </p>
                          <p className="text-[8px] font-black text-slate-900 leading-none mt-0.5 uppercase truncate">
                            {tempProfile.schoolName || 'NAMA SEKOLAH ANDA'}
                          </p>
                          <p className="text-[5.5px] text-slate-500 leading-none mt-1 font-mono truncate">
                            NPSN: {tempProfile.npsn} | Wilayah: {tempProfile.district} | Email: {tempProfile.kopEmail || 'info@sekolah.sch.id'}
                          </p>
                        </div>

                        {/* Right Logo */}
                        <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center overflow-hidden">
                          {tempResolvedRightLogoUrl && !tempImgErrorRight ? (
                            <img src={tempResolvedRightLogoUrl} className="max-w-full max-h-full object-contain" alt="" />
                          ) : (
                            <div className="text-[6px] font-bold text-slate-400">Kemdikbud</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Footer buttons */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2.5">
              <button
                id="btn-cancel-profile"
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-200/60 rounded-xl transition cursor-pointer"
              >
                Batal
              </button>
              <button
                id="btn-save-profile"
                type="button"
                onClick={handleSave}
                className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl flex items-center gap-1.5 shadow-md hover:shadow-indigo-100 transition duration-150 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Simpan Konfigurasi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
