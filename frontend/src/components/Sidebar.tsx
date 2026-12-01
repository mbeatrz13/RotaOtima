import React from 'react'
import { Map, BarChart3, MapPin, Share2 } from 'lucide-react'

interface SidebarProps {
  activeTab: 'planejador' | 'analises' | 'pontos'
  setActiveTab: (tab: 'planejador' | 'analises' | 'pontos') => void
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="w-64 bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0 shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-200">
          <Share2 className="w-5 h-5 rotate-90" />
        </div>
        <div>
          <h1 className="font-bold text-slate-900 text-base leading-tight">RotaOtima</h1>
          <p className="text-[10px] tracking-wider font-semibold text-slate-400 uppercase">
            Roteirização Inteligente
          </p>
        </div>
      </div>

      <div className="px-4 py-2 flex-1">
        <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
          Workspace
        </p>
        <nav className="space-y-1">
          <button
            onClick={() => setActiveTab('planejador')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'planejador'
                ? 'bg-blue-50/80 text-blue-600 font-semibold'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Map className={`w-4 h-4 ${activeTab === 'planejador' ? 'text-blue-600' : 'text-slate-400'}`} />
              <span>Planejador</span>
            </div>
            {activeTab === 'planejador' && (
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('analises')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'analises'
                ? 'bg-blue-50/80 text-blue-600 font-semibold'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <BarChart3 className={`w-4 h-4 ${activeTab === 'analises' ? 'text-blue-600' : 'text-slate-400'}`} />
              <span>Análises</span>
            </div>
            {activeTab === 'analises' && (
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('pontos')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'pontos'
                ? 'bg-blue-50/80 text-blue-600 font-semibold'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <MapPin className={`w-4 h-4 ${activeTab === 'pontos' ? 'text-blue-600' : 'text-slate-400'}`} />
              <span>Pontos</span>
            </div>
            {activeTab === 'pontos' && (
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            )}
          </button>
        </nav>
      </div>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 p-3 rounded-xl text-xs text-slate-500 flex items-center justify-between">
          <span>POO + Banco de Dados</span>
          <span className="font-semibold text-blue-600">v1.0</span>
        </div>
      </div>
    </aside>
  )
}
