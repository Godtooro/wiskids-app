import React, { useState } from 'react';
import { ArrowLeft, Calculator, Grid, HelpCircle, Play, Shuffle, ListOrdered, Eye, X, Sparkles } from 'lucide-react';
import { UserProfile } from '../../types/education';
import { soundService } from '../../services/soundService';

export type MathGameMode = 'classic' | 'factors' | 'grid' | 'mixed';

interface MathHubViewProps {
  profile: UserProfile;
  onStartOperationsGame: (mode: MathGameMode) => void;
  onStartTablePractice: (tableNumber: number | 'all', ordered: boolean) => void;
  onBack: () => void;
}

const TABLE_COLORS = [
  'from-sky-500 to-blue-600',
  'from-emerald-500 to-teal-600',
  'from-amber-400 to-orange-500',
  'from-rose-500 to-pink-600',
  'from-indigo-500 to-violet-600',
  'from-cyan-500 to-sky-600',
  'from-lime-500 to-emerald-600',
  'from-fuchsia-500 to-purple-600',
  'from-orange-500 to-red-500',
  'from-teal-500 to-cyan-600'
];

export const MathHubView: React.FC<MathHubViewProps> = ({
  profile,
  onStartOperationsGame,
  onStartTablePractice,
  onBack
}) => {
  const [orderedMode, setOrderedMode] = useState(true);
  const [previewTable, setPreviewTable] = useState<number | null>(null);

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            soundService.playTap();
            onBack();
          }}
          className="touch-target flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border-2 border-slate-200 hover:border-slate-300 font-black text-slate-700 shadow-sm active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Volver al Inicio</span>
        </button>

        <div className="bg-blue-100 text-blue-900 border border-blue-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-black">
          {profile.subjectStats?.matematicas?.correct || 0} aciertos en Matemáticas
        </div>
      </div>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-500/20 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-white/20 backdrop-blur-md border-2 border-white/40 flex items-center justify-center text-4xl sm:text-5xl shadow-inner shrink-0">
              🧮
            </div>
            <div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
                Matemáticas y Tablas
              </h1>
              <p className="text-sky-100 font-bold text-sm sm:text-base mt-1">
                Elige un juego de operaciones o practica las tablas de multiplicar del 1 al 10.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 1: Juegos de Operaciones */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            <span>🎮</span>
            <span>Juegos de Operaciones</span>
          </h2>
          <span className="text-xs font-bold text-slate-400">Calcula jugando</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Operaciones Clásicas */}
          <button
            type="button"
            onClick={() => {
              soundService.playTap();
              onStartOperationsGame('classic');
            }}
            className="group touch-target p-5 rounded-3xl bg-white hover:bg-blue-50/60 border-2 border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-md transition-all active:scale-95 text-left flex flex-col justify-between min-h-[160px]"
          >
            <div className="flex items-center justify-between w-full mb-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <Calculator className="w-6 h-6" />
              </div>
              <span className="text-xs font-black bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full">
                Sumas y Restas
              </span>
            </div>
            <div>
              <h3 className="font-black text-lg text-slate-800 group-hover:text-blue-700">
                Operaciones Clásicas
              </h3>
              <p className="text-xs font-bold text-slate-500 mt-1">
                Sumas con dibujos, cálculo vertical y retos rápidos.
              </p>
            </div>
          </button>

          {/* Adivina los Factores */}
          <button
            type="button"
            onClick={() => {
              soundService.playTap();
              onStartOperationsGame('factors');
            }}
            className="group touch-target p-5 rounded-3xl bg-white hover:bg-amber-50/60 border-2 border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-md transition-all active:scale-95 text-left flex flex-col justify-between min-h-[160px]"
          >
            <div className="flex items-center justify-between w-full mb-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <HelpCircle className="w-6 h-6" />
              </div>
              <span className="text-xs font-black bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
                ? × ? = 35
              </span>
            </div>
            <div>
              <h3 className="font-black text-lg text-slate-800 group-hover:text-amber-700">
                Adivina los Factores
              </h3>
              <p className="text-xs font-bold text-slate-500 mt-1">
                Elige dos números que multiplicados den el resultado.
              </p>
            </div>
          </button>

          {/* Cuadrícula de Áreas */}
          <button
            type="button"
            onClick={() => {
              soundService.playTap();
              onStartOperationsGame('grid');
            }}
            className="group touch-target p-5 rounded-3xl bg-white hover:bg-emerald-50/60 border-2 border-slate-200 hover:border-emerald-400 shadow-sm hover:shadow-md transition-all active:scale-95 text-left flex flex-col justify-between min-h-[160px]"
          >
            <div className="flex items-center justify-between w-full mb-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Grid className="w-6 h-6" />
              </div>
              <span className="text-xs font-black bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                Visual 10×10
              </span>
            </div>
            <div>
              <h3 className="font-black text-lg text-slate-800 group-hover:text-emerald-700">
                Cuadrícula de Multiplicar
              </h3>
              <p className="text-xs font-bold text-slate-500 mt-1">
                Pinta filas y columnas en la cuadrícula para formar el área.
              </p>
            </div>
          </button>

          {/* Mix de Multiplicación */}
          <button
            type="button"
            onClick={() => {
              soundService.playTap();
              onStartOperationsGame('mixed');
            }}
            className="group touch-target p-5 rounded-3xl bg-white hover:bg-purple-50/60 border-2 border-slate-200 hover:border-purple-400 shadow-sm hover:shadow-md transition-all active:scale-95 text-left flex flex-col justify-between min-h-[160px]"
          >
            <div className="flex items-center justify-between w-full mb-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-xs font-black bg-purple-100 text-purple-800 px-2.5 py-1 rounded-full">
                Mix Retos
              </span>
            </div>
            <div>
              <h3 className="font-black text-lg text-slate-800 group-hover:text-purple-700">
                Mix de Multiplicación
              </h3>
              <p className="text-xs font-bold text-slate-500 mt-1">
                Combina factores, cuadrícula y preguntas rápidas.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Section 2: Tablas de Multiplicar (1 al 10) */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <span>✖️</span>
              <span>Tablas de Multiplicar (del 1 al 10)</span>
            </h2>
            <p className="text-xs sm:text-sm font-bold text-slate-500 mt-0.5">
              Puedes repasar la tabla con el ojo 👁️ o empezar a jugar directamente.
            </p>
          </div>

          {/* Order Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => {
                soundService.playTap();
                setOrderedMode(true);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                orderedMode
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <ListOrdered className="w-4 h-4" />
              <span>En orden (1→10)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundService.playTap();
                setOrderedMode(false);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                !orderedMode
                  ? 'bg-white text-amber-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Shuffle className="w-4 h-4" />
              <span>Mezcladas</span>
            </button>
          </div>
        </div>

        {/* Tables 1-10 Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num, idx) => (
            <div
              key={num}
              className="rounded-2xl border-2 border-slate-200 hover:border-blue-300 bg-slate-50/70 p-3 sm:p-4 flex flex-col justify-between gap-3 transition-all hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${TABLE_COLORS[idx]} text-white font-black text-xl flex items-center justify-center shadow-sm`}
                >
                  {num}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundService.playTap();
                    setPreviewTable(num);
                  }}
                  title={`Ver tabla del ${num}`}
                  className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-300 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              <div>
                <div className="font-black text-slate-800 text-base">Tabla del {num}</div>
                <div className="text-[11px] font-bold text-slate-400">
                  {num} × 1 hasta {num} × 10
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundService.playTap();
                  onStartTablePractice(num, orderedMode);
                }}
                className="touch-target w-full py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Practicar</span>
              </button>
            </div>
          ))}
        </div>

        {/* All Tables Mixed CTA */}
        <div className="mt-5 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-black text-slate-800 text-base sm:text-lg">
              ¿Ya te sabes varias tablas?
            </h3>
            <p className="text-xs sm:text-sm font-bold text-slate-500">
              Ponte a prueba con 10 multiplicaciones aleatorias de todas las tablas (del 1 al 10).
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundService.playTap();
              onStartTablePractice('all', false);
            }}
            className="touch-target w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-sm sm:text-base shadow-md shadow-amber-400/20 flex items-center justify-center gap-2 active:scale-95 transition-all shrink-0"
          >
            <Shuffle className="w-5 h-5" />
            <span>¡Todas las Tablas Mezcladas!</span>
          </button>
        </div>
      </div>

      {/* Preview / Study Table Modal */}
      {previewTable !== null && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border-2 border-slate-200 shadow-2xl animate-pop">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${TABLE_COLORS[previewTable - 1]} text-white font-black text-2xl flex items-center justify-center shadow`}
                >
                  {previewTable}
                </div>
                <div>
                  <h3 className="font-black text-xl text-slate-800">Tabla del {previewTable}</h3>
                  <p className="text-xs font-bold text-slate-400">Repasa antes de empezar</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTable(null)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 my-4">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((mult) => (
                <div
                  key={mult}
                  className="bg-sky-50 border border-sky-200 rounded-xl px-3 py-2 flex items-center justify-between font-black text-slate-800 text-sm sm:text-base"
                >
                  <span className="text-slate-600">
                    {previewTable} × {mult}
                  </span>
                  <span className="text-blue-600">= {previewTable * mult}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-5">
              <button
                type="button"
                onClick={() => setPreviewTable(null)}
                className="flex-1 py-3 rounded-2xl border-2 border-slate-200 font-black text-slate-600 hover:bg-slate-50"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => {
                  const tbl = previewTable;
                  setPreviewTable(null);
                  soundService.playTap();
                  onStartTablePractice(tbl, orderedMode);
                }}
                className="flex-1 py-3 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white font-black flex items-center justify-center gap-2 shadow-md"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>¡Practicar!</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
