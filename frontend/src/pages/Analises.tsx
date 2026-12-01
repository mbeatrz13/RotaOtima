import React, { useState, useEffect } from 'react'
import { Filter, TrendingUp, Clock, Navigation, Loader2 } from 'lucide-react'
import { ViagemHistorico, Usuario } from '../types'
import { buscarAnalisesConsultas } from '../services/api'

interface AnalisesProps {
  usuario: Usuario | null
  historico: ViagemHistorico[]
}

export const Analises: React.FC<AnalisesProps> = ({ usuario, historico: historicoProp }) => {
  const [diaFiltro, setDiaFiltro] = useState<string>('todos')
  const [ordenacao, setOrdenacao] = useState<'rapidas' | 'longas' | 'recentes'>('recentes')
  const [viagens, setViagens] = useState<ViagemHistorico[]>(historicoProp)
  const [carregando, setCarregando] = useState(false)

  useEffect(() => {
    async function carregarConsultas() {
      if (!usuario) return
      setCarregando(true)
      try {
        const dados = await buscarAnalisesConsultas(usuario.id, diaFiltro, 'todos', ordenacao)
        setViagens(dados)
      } catch {
        const dadosLocais = historicoProp.filter(v => {
          if (diaFiltro !== 'todos' && v.diaSemana !== diaFiltro) return false
          return true
        }).sort((a, b) => {
          if (ordenacao === 'rapidas') return a.tempoMinutos - b.tempoMinutos
          if (ordenacao === 'longas') return b.distanciaKm - a.distanciaKm
          return b.id - a.id
        })
        setViagens(dadosLocais)
      } finally {
        setCarregando(false)
      }
    }

    carregarConsultas()
  }, [usuario, diaFiltro, ordenacao, historicoProp])

  const totalViagens = viagens.length
  const tempoMedio = totalViagens > 0
    ? Math.round(viagens.reduce((acc, v) => acc + v.tempoMinutos, 0) / totalViagens)
    : 0
  const distanciaMedia = totalViagens > 0
    ? (viagens.reduce((acc, v) => acc + v.distanciaKm, 0) / totalViagens).toFixed(1)
    : 0

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Análise Comparativa de Rotas</h2>
        <p className="text-slate-500 text-sm mt-0.5">
          Formulário de consultas ao banco de dados: compare variações de tempo e trajetos salvos ao longo dos dias da semana.
        </p>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
          <Filter className="w-3.5 h-3.5 text-blue-600" />
          <span>Filtros da Consulta</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Dia da Semana</label>
            <select
              value={diaFiltro}
              onChange={(e) => setDiaFiltro(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="todos">Todos os dias da semana</option>
              <option value="Segunda-feira">Segunda-feira</option>
              <option value="Terça-feira">Terça-feira</option>
              <option value="Quarta-feira">Quarta-feira</option>
              <option value="Quinta-feira">Quinta-feira</option>
              <option value="Sexta-feira">Sexta-feira</option>
              <option value="Sábado">Sábado</option>
              <option value="Domingo">Domingo</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Classificação (Order By)</label>
            <select
              value={ordenacao}
              onChange={(e) => setOrdenacao(e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="recentes">Mais Recentes</option>
              <option value="rapidas">Mais Rápidas (Menor Tempo)</option>
              <option value="longas">Mais Longas (Maior Quilometragem)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Tempo Médio Registrado</span>
            <p className="text-2xl font-bold text-slate-900">{tempoMedio} min</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <Navigation className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Distância Média</span>
            <p className="text-2xl font-bold text-slate-900">{distanciaMedia} km</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Total de Registros</span>
            <p className="text-2xl font-bold text-slate-900">{totalViagens} rotas</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-3.5 px-6">Data / Dia</th>
              <th className="py-3.5 px-6">Origem ➔ Destino</th>
              <th className="py-3.5 px-6">Paradas</th>
              <th className="py-3.5 px-6">Tempo</th>
              <th className="py-3.5 px-6">Distância</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {carregando ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-slate-400">
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                    <span>Executando consulta SQL no banco...</span>
                  </div>
                </td>
              </tr>
            ) : viagens.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-slate-400">
                  Nenhuma rota encontrada para os filtros selecionados.
                </td>
              </tr>
            ) : (
              viagens.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6 text-xs text-slate-500">
                    <span className="font-semibold text-slate-800 block">{v.diaSemana}</span>
                    <span>{v.data}</span>
                  </td>
                  <td className="py-4 px-6 font-semibold text-slate-900">
                    {v.origem} <span className="text-blue-600">➔</span> {v.destino}
                  </td>
                  <td className="py-4 px-6 text-xs text-slate-500">
                    {v.paradas && v.paradas.length > 0 ? v.paradas.join(', ') : 'Direto'}
                  </td>
                  <td className="py-4 px-6 font-bold text-blue-600">
                    {v.tempoMinutos} min
                  </td>
                  <td className="py-4 px-6 text-slate-600 font-medium">
                    {v.distanciaKm} km
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  )
}
