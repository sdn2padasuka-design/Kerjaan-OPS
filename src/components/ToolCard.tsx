/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ToolItem } from '../types';
import * as Icons from 'lucide-react';
import { ExternalLink, Copy, Check, Star } from 'lucide-react';

interface ToolCardProps {
  key?: string;
  tool: ToolItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

// Map icon string names to actual Lucide component objects
const getIconComponent = (name: string) => {
  // Safe lookup with default fallback
  const IconComponent = (Icons as any)[name];
  return IconComponent || Icons.HelpCircle;
};

// Map categories to color presets
const categoryStyles = {
  core: {
    bg: 'bg-indigo-50/50',
    border: 'border-indigo-100',
    iconColor: 'text-indigo-600',
    badgeBg: 'bg-indigo-50 text-indigo-700',
    label: 'Data Pokok (Dapodik)',
    colorClass: 'indigo'
  },
  finance: {
    bg: 'bg-emerald-50/50',
    border: 'border-emerald-100',
    iconColor: 'text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700',
    label: 'Keuangan & Sarpras',
    colorClass: 'emerald'
  },
  student: {
    bg: 'bg-violet-50/50',
    border: 'border-violet-100',
    iconColor: 'text-violet-600',
    badgeBg: 'bg-violet-50 text-violet-700',
    label: 'Kesiswaan & Alumni',
    colorClass: 'violet'
  },
  academic: {
    bg: 'bg-amber-50/50',
    border: 'border-amber-100',
    iconColor: 'text-amber-600',
    badgeBg: 'bg-amber-50 text-amber-700',
    label: 'Persuratan & Akademik',
    colorClass: 'amber'
  },
  staff: {
    bg: 'bg-rose-50/50',
    border: 'border-rose-100',
    iconColor: 'text-rose-600',
    badgeBg: 'bg-rose-50 text-rose-700',
    label: 'Pendidik & Kepegawaian',
    colorClass: 'rose'
  }
};

export default function ToolCard({ tool, isFavorite, onToggleFavorite }: ToolCardProps) {
  const [copied, setCopied] = useState(false);
  const style = categoryStyles[tool.category] || categoryStyles.core;
  const ToolIcon = getIconComponent(tool.iconName);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(tool.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id={`tool-card-${tool.id}`}
      className={`group relative bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md hover:border-slate-200/80 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between`}
    >
      {/* Category Accent Stripe */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl ${
        tool.category === 'core' ? 'bg-indigo-500' :
        tool.category === 'finance' ? 'bg-emerald-500' :
        tool.category === 'student' ? 'bg-violet-500' :
        tool.category === 'academic' ? 'bg-amber-500' : 'bg-rose-500'
      }`}></div>

      <div>
        {/* Header inside Card */}
        <div className="flex items-start justify-between gap-2 mt-1 mb-3">
          <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${style.badgeBg}`}>
            {style.label}
          </span>
          <div className="flex items-center gap-1">
            <button
              id={`btn-fav-${tool.id}`}
              onClick={() => onToggleFavorite(tool.id)}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isFavorite 
                  ? 'bg-amber-50 text-amber-500 hover:bg-amber-100' 
                  : 'text-slate-300 hover:text-slate-400 hover:bg-slate-50'
              }`}
              title={isFavorite ? "Hapus dari Favorit" : "Tambah ke Favorit"}
            >
              <Star className="w-4 h-4" fill={isFavorite ? "currentColor" : "none"} />
            </button>
          </div>
        </div>

        {/* Info Area */}
        <div className="flex items-start gap-3.5">
          <div className={`p-3 rounded-xl shrink-0 ${style.bg} ${style.iconColor} transition-transform group-hover:scale-105 duration-200`}>
            <ToolIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base leading-tight group-hover:text-blue-600 transition-colors flex items-center gap-1.5">
              {tool.name}
              {tool.badge && (
                <span className="inline-block text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-semibold whitespace-nowrap">
                  {tool.badge}
                </span>
              )}
            </h3>
            {/* Trimmed URL for display */}
            <p className="text-[11px] text-slate-400 font-mono mt-0.5 max-w-[200px] truncate" title={tool.url}>
              {tool.url.replace(/^https?:\/\/(www\.)?/, '')}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-500 text-xs mt-3.5 leading-relaxed">
          {tool.description}
        </p>
      </div>

      {/* Actions Bar */}
      <div className="flex items-center gap-2 mt-5 pt-3.5 border-t border-slate-50">
        <button
          id={`btn-copy-${tool.id}`}
          onClick={handleCopy}
          className="flex-1 py-2 text-xs font-medium text-slate-500 hover:text-slate-700 hover:bg-slate-50 border border-slate-100 hover:border-slate-200 rounded-xl transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
          title="Salin alamat URL aplikasi"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-emerald-600">Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Salin Link</span>
            </>
          )}
        </button>

        <a
          id={`btn-open-${tool.id}`}
          href={tool.url}
          target="_blank"
          referrerPolicy="no-referrer"
          rel="noopener noreferrer"
          className="flex-1 py-2 text-xs font-semibold bg-slate-800 text-white hover:bg-slate-950 rounded-xl transition-all duration-150 flex items-center justify-center gap-1.5 shadow-xs"
        >
          <span>Buka Aplikasi</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
