import React from 'react';
import { ArrowLeft, ShieldCheck, Flame, Brain, Play } from 'lucide-react';
import { Difficulty } from '../types/game';

interface LevelSelectionProps {
  onSelectLevel: (difficulty: Difficulty) => void;
  onBack: () => void;
}

const LEVELS: Array<{
  id: Difficulty;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  icon: React.ReactNode;
  cardBorder: string;
  iconBg: string;
  buttonGradient: string;
}> = [
  {
    id: 'easy',
    title: 'MUDAH',
    subtitle: 'Aras Asas',
    description: 'Soalan asas nisbah tiga kuantiti, nilai berkaitan dan kadar mudah (12 soalan).',
    badge: 'TAHAP 1 · EASY',
    icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
    cardBorder: 'border-emerald-500/40 hover:border-emerald-400',
    iconBg: 'bg-emerald-500/20 border-emerald-500/30',
    buttonGradient: 'from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-emerald-500/25'
  },
  {
    id: 'medium',
    title: 'SEDERHANA',
    subtitle: 'Aras Aplikasi',
    description: 'Soalan aplikasi menyamakan nisbah sepunya, kadar dan kadaran harian (12 soalan).',
    badge: 'TAHAP 2 · MEDIUM',
    icon: <Flame className="w-6 h-6 text-amber-400" />,
    cardBorder: 'border-amber-500/40 hover:border-amber-400',
    iconBg: 'bg-amber-500/20 border-amber-500/30',
    buttonGradient: 'from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 shadow-amber-500/25'
  },
  {
    id: 'hard',
    title: 'TINGGI',
    subtitle: 'Aras Penyelesaian Masalah',
    description: 'Soalan penyelesaian masalah pelbagai langkah dan anggaran (12 soalan).',
    badge: 'TAHAP 3 · HARD',
    icon: <Brain className="w-6 h-6 text-rose-400" />,
    cardBorder: 'border-rose-500/40 hover:border-rose-400',
    iconBg: 'bg-rose-500/20 border-rose-500/30',
    buttonGradient: 'from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 shadow-rose-500/25'
  }
];

export const LevelSelection: React.FC<LevelSelectionProps> = ({
  onSelectLevel,
  onBack
}) => {
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-slate-950/80">
      <div className="max-w-2xl w-full bg-slate-900 border-2 border-indigo-500/40 rounded-3xl p-6 md:p-8 shadow-2xl text-center relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute -top-24 -left-24 w-52 h-52 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-52 h-52 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-bold tracking-wider uppercase mb-3">
          <span>Pemilihan Tahap Kesukaran</span>
        </div>

        <h1 className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 tracking-tight leading-tight mb-2">
          PILIH TAHAP CABARAN
        </h1>
        <p className="text-slate-300 text-xs md:text-sm mb-6 max-w-lg mx-auto">
          Setiap tahap mempunyai <strong className="text-white">12 soalan</strong> (SP 4.4.1 hingga SP 4.4.4) dengan <strong className="text-rose-300">3 nyawa</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-6 text-left">
          {LEVELS.map((level) => (
            <div
              key={level.id}
              className={`bg-slate-800/80 border-2 ${level.cardBorder} rounded-2xl p-4 flex flex-col justify-between transition-all`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className={`w-11 h-11 rounded-xl border ${level.iconBg} flex items-center justify-center shrink-0`}>
                    {level.icon}
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                    {level.badge}
                  </span>
                </div>

                <h2 className="text-lg font-black text-white leading-tight">
                  {level.title}
                </h2>
                <div className="text-xs font-bold text-sky-300 mb-2">
                  {level.title} – {level.subtitle}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {level.description}
                </p>
              </div>

              <button
                onClick={() => onSelectLevel(level.id)}
                className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r ${level.buttonGradient} text-white font-extrabold text-xs shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer`}
              >
                <Play className="w-4 h-4 fill-white" />
                <span>PILIH {level.title}</span>
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold text-sm transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-indigo-400" />
          <span>KEMBALI KE MENU UTAMA</span>
        </button>
      </div>
    </div>
  );
};
