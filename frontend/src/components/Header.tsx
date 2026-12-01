import React from 'react'
import { User, LogOut } from 'lucide-react'
import { Usuario } from '../types'

interface HeaderProps {
  currentTab: string
  usuario: Usuario | null
  onLogout: () => void
}

export const Header: React.FC<HeaderProps> = ({ currentTab, usuario, onLogout }) => {
  const getTabLabel = (tab: string) => {
    switch (tab) {
      case 'planejador':
        return 'Planejador de Trajeto'
      case 'analises':
        return 'Análise Comparativa (Consultas BD)'
      case 'pontos':
        return 'Gerenciamento de Pontos (CRUD)'
      default:
        return 'Dashboard'
    }
  }

  return (
    <header className="h-16 px-8 border-b border-slate-100 bg-white/70 backdrop-blur-md flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-2 text-sm">
        <span className="text-slate-400 font-medium">Sistema</span>
        <span className="text-slate-300">/</span>
        <span className="text-slate-800 font-semibold">{getTabLabel(currentTab)}</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-100 py-1.5 px-3 rounded-full">
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold">
            <User className="w-3.5 h-3.5" />
          </div>
          <div className="text-left pr-1">
            <p className="text-xs font-semibold text-slate-800 leading-tight">
              {usuario?.nome || 'Convidado'}
            </p>
            <p className="text-[10px] text-blue-600 font-medium">
              {usuario?.email || 'Sem sessão'}
            </p>
          </div>
        </div>

        <button
          onClick={onLogout}
          title="Encerrar sessão"
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  )
}
