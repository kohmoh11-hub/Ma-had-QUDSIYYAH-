import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, Users, UserCheck, ShieldAlert, Bed } from 'lucide-react';

export const AsramaView: React.FC = () => {
  const { kamarList, santriList, setSelectedSantriId, setCurrentView } = useApp();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Manajemen Asrama & Kamar Santri</h2>
          <p className="text-xs text-slate-500 mt-0.5">Pengelolaan kapasitas gedung, kamar, musyrif (wali kamar), dan penghuni.</p>
        </div>
      </div>

      {/* Kamar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kamarList.map(kamar => {
          const penghuni = santriList.filter(s => s.kamarId === kamar.id && s.status === 'Aktif');
          const persentase = Math.round((penghuni.length / kamar.kapasitas) * 100);

          return (
            <div key={kamar.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg">
                    {kamar.gedung}
                  </span>
                  <span className={`text-xs font-bold ${persentase >= 90 ? 'text-rose-600' : 'text-emerald-700'}`}>
                    {penghuni.length} / {kamar.kapasitas} Bed
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-900 mb-1">{kamar.namaKamar}</h3>
                <p className="text-xs text-slate-500 mb-4">{kamar.keterangan}</p>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 rounded-full h-2 mb-4 overflow-hidden">
                  <div 
                    className={`h-2 rounded-full ${persentase >= 90 ? 'bg-rose-500' : 'bg-emerald-600'}`}
                    style={{ width: `${Math.min(persentase, 100)}%` }}
                  ></div>
                </div>

                <div className="flex items-center space-x-2 text-xs text-slate-600 mb-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Musyrif: <strong className="text-slate-800">{kamar.namaMusyrif}</strong></span>
                </div>

                {/* Penghuni list preview */}
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Daftar Penghuni ({penghuni.length}):</p>
                  <div className="max-h-36 overflow-y-auto space-y-1 pr-1">
                    {penghuni.length === 0 ? (
                      <p className="text-xs text-slate-400 italic">Kamar masih kosong.</p>
                    ) : (
                      penghuni.map(s => (
                        <div key={s.id} className="flex items-center justify-between text-xs py-1 px-2.5 bg-slate-50 rounded-lg hover:bg-emerald-50 transition">
                          <button
                            onClick={() => {
                              setSelectedSantriId(s.id);
                              setCurrentView('santri');
                            }}
                            className="font-bold text-slate-800 hover:text-emerald-700 text-left truncate"
                          >
                            {s.namaLengkap}
                          </button>
                          <span className="text-[10px] text-slate-500 font-medium shrink-0 ml-2">{s.kelasFormal}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Status: Aktif & Terawat</span>
                <button
                  onClick={() => {
                    alert(`Detail kamar ${kamar.namaKamar} dikelola oleh musyrif ${kamar.namaMusyrif}.`);
                  }}
                  className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-xl font-bold transition"
                >
                  Kelola Kamar
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
