import React, { useState } from 'react'
import { 
  GitFork, 
  Clock, 
  Navigation, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  MapPin, 
  Bookmark,
  AlertCircle,
  Car,
  Footprints
} from 'lucide-react'
import { Ponto, CriterioOtimizacao, ModoTransporte, CondicoesTempoReal, RotaResultado } from '../types'
import { MapView } from '../components/MapView'
import { calcularMelhorTrajeto } from '../services/api'
import { buscarTrajetoRuasReais } from '../services/osrm'

interface RoutePlannerProps {
  pontos: Ponto[]
  onSalvarViagem: (resultado: RotaResultado, origem: string, destino: string, paradas: string[], condicoes: CondicoesTempoReal) => void
  onNavegarParaPontos: () => void
}

export const RoutePlanner: React.FC<RoutePlannerProps> = ({ pontos, onSalvarViagem, onNavegarParaPontos }) => {
  const [pontoInicialId, setPontoInicialId] = useState<number | ''>('')
  const [pontoFinalId, setPontoFinalId] = useState<number | ''>('')
  const [paradas, setParadas] = useState<number[]>([])
  const [criterio, setCriterio] = useState<CriterioOtimizacao>('tempo')
  const [modoTransporte, setModoTransporte] = useState<ModoTransporte>('carro')
  const [salvo, setSalvo] = useState(false)

  const condicoes: CondicoesTempoReal = {
    transito: 'livre',
    clima: 'limpo',
    incidente: 'nenhum'
  }

  const [resultado, setResultado] = useState<RotaResultado | null>(null)
  const [calculando, setCalculando] = useState(false)

  const adicionarParada = () => {
    setParadas([...paradas, 0])
  }

  const removerParada = (index: number) => {
    setParadas(paradas.filter((_, i) => i !== index))
  }

  const atualizarParada = (index: number, valor: number) => {
    const novasParadas = [...paradas]
    novasParadas[index] = valor
    setParadas(novasParadas)
  }

  const handleCalcular = async () => {
    if (!pontoInicialId || !pontoFinalId) {
      alert("Selecione o ponto inicial e o ponto final!")
      return
    }

    setCalculando(true)
    setSalvo(false)

    try {
      let caminhoFinal: Ponto[] = []
      let distanciaCalculada = 0
      let tempoCalculado = 0
      let detalhesCalculo = ""

      try {
        const resBack = await calcularMelhorTrajeto({
          pontoInicialId: Number(pontoInicialId),
          pontoFinalId: Number(pontoFinalId),
          paradasIds: paradas.filter(p => p > 0),
          criterio,
          condicoes
        })
        caminhoFinal = resBack.caminho
        distanciaCalculada = resBack.distanciaKm
        tempoCalculado = resBack.tempoMinutos
        detalhesCalculo = resBack.detalhes
      } catch {
        const pInicial = pontos.find(p => p.id === Number(pontoInicialId))
        const pFinal = pontos.find(p => p.id === Number(pontoFinalId))
        const pontosParadas = paradas
          .map(id => pontos.find(p => p.id === Number(id)))
          .filter((p): p is Ponto => Boolean(p))

        if (!pInicial || !pFinal) {
          setCalculando(false)
          return
        }

        caminhoFinal = [pInicial, ...pontosParadas, pFinal]
      }

      const resultadoRuas = await buscarTrajetoRuasReais(caminhoFinal, modoTransporte)

      if (resultadoRuas) {
        distanciaCalculada = resultadoRuas.distanciaKm
        tempoCalculado = resultadoRuas.tempoMinutos
      }

      setResultado({
        caminho: caminhoFinal,
        distanciaKm: distanciaCalculada,
        tempoMinutos: tempoCalculado,
        detalhes: detalhesCalculo || `Rota traçada por vias para ${modoTransporte === 'carro' ? 'automóvel' : 'pedestre'}.`,
        geometriaRuas: resultadoRuas ? resultadoRuas.geometriaRuas : undefined
      })
    } finally {
      setCalculando(false)
    }
  }

  const handleSalvar = () => {
    if (!resultado) return
    const pInicial = pontos.find(p => p.id === Number(pontoInicialId))?.nome || "Origem"
    const pFinal = pontos.find(p => p.id === Number(pontoFinalId))?.nome || "Destino"
    const nomesParadas = paradas.map(id => pontos.find(p => p.id === id)?.nome).filter(Boolean) as string[]

    onSalvarViagem(resultado, pInicial, pFinal, nomesParadas, condicoes)
    setSalvo(true)
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {pontos.length === 0 && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200/80 rounded-2xl flex items-center justify-between text-amber-800 text-sm">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <p className="font-semibold">Nenhum ponto de interesse cadastrado no banco de dados.</p>
              <p className="text-xs text-amber-700">Cadastre os nós da malha viária para que o sistema possa calcular trajetos.</p>
            </div>
          </div>
          <button
            onClick={onNavegarParaPontos}
            className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer"
          >
            Cadastrar Pontos
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[11px] font-semibold uppercase tracking-wider mb-3">
              <GitFork className="w-3.5 h-3.5" />
              <span>Algoritmo de Dijkstra & OSRM</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Planejador de Trajeto</h2>
            <p className="text-slate-500 text-sm mt-1">
              Roteirização viável por ruas e avenidas reais para carros ou pedestres.
            </p>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Modo de Deslocamento
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 rounded-xl border border-slate-100">
              <button
                type="button"
                onClick={() => setModoTransporte('carro')}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  modoTransporte === 'carro'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Car className="w-4 h-4" />
                <span>Carro</span>
              </button>
              <button
                type="button"
                onClick={() => setModoTransporte('pedestre')}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  modoTransporte === 'pedestre'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Footprints className="w-4 h-4" />
                <span>Pedestre</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Ponto Inicial
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-100"></span>
                <select
                  value={pontoInicialId}
                  onChange={(e) => setPontoInicialId(Number(e.target.value) || '')}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200/70 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all cursor-pointer"
                >
                  <option value="">
                    {pontos.length === 0 ? "Nenhum ponto cadastrado" : "Selecione o ponto de partida"}
                  </option>
                  {pontos.map(p => (
                    <option key={p.id} value={p.id}>{p.nome} ({p.categoria})</option>
                  ))}
                </select>
              </div>
            </div>

            {paradas.map((paradaId, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="relative flex-1 flex items-center">
                  <span className="absolute left-3 w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <select
                    value={paradaId || ''}
                    onChange={(e) => atualizarParada(index, Number(e.target.value))}
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200/70 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Selecione a parada {index + 1}</option>
                    {pontos.map(p => (
                      <option key={p.id} value={p.id}>{p.nome}</option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={() => removerParada(index)}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={adicionarParada}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 py-1 px-1 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Adicionar parada</span>
            </button>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Ponto Final
              </label>
              <div className="relative flex items-center">
                <MapPin className="absolute left-3 w-4 h-4 text-blue-600" />
                <select
                  value={pontoFinalId}
                  onChange={(e) => setPontoFinalId(Number(e.target.value) || '')}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200/70 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all cursor-pointer"
                >
                  <option value="">
                    {pontos.length === 0 ? "Nenhum ponto cadastrado" : "Selecione o destino"}
                  </option>
                  {pontos.map(p => (
                    <option key={p.id} value={p.id}>{p.nome} ({p.categoria})</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Critério de Otimização
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 rounded-xl border border-slate-100">
              <button
                type="button"
                onClick={() => setCriterio('tempo')}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  criterio === 'tempo'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Menor tempo</span>
              </button>
              <button
                type="button"
                onClick={() => setCriterio('distancia')}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  criterio === 'distancia'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Menor distância</span>
              </button>
            </div>
          </div>

          <button
            onClick={handleCalcular}
            disabled={calculando || pontos.length < 2}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {calculando ? (
              <span>Calculando percurso viário...</span>
            ) : (
              <>
                <Navigation className="w-4 h-4" />
                <span>Calcular Melhor Trajeto</span>
              </>
            )}
          </button>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="h-[460px]">
            <MapView 
              pontos={pontos} 
              rotaCalculada={resultado?.caminho} 
              geometriaRuas={resultado?.geometriaRuas}
            />
          </div>

          {resultado && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
                    Trajeto Viário Otimizado ({modoTransporte === 'carro' ? 'Automóvel' : 'Pedestre'})
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                    {resultado.caminho[0]?.nome} ➔ {resultado.caminho[resultado.caminho.length - 1]?.nome}
                  </h3>
                </div>

                <button
                  onClick={handleSalvar}
                  disabled={salvo}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    salvo
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                  }`}
                >
                  {salvo ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Salvo no Perfil</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>Salvar Rota</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 py-3 border-y border-slate-100">
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Tempo Real de Rua</span>
                  <p className="text-xl font-bold text-blue-600">{resultado.tempoMinutos} min</p>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Quilometragem Real</span>
                  <p className="text-xl font-bold text-slate-800">{resultado.distanciaKm} km</p>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Nós Percorridos</span>
                  <p className="text-xl font-bold text-slate-800">{resultado.caminho.length} pontos</p>
                </div>
              </div>

              <div>
                <span className="text-xs font-medium text-slate-400 block mb-2">Itinerário percorrido:</span>
                <div className="flex flex-wrap items-center gap-2">
                  {resultado.caminho.map((p, idx) => (
                    <React.Fragment key={p.id}>
                      <span className="px-2.5 py-1 bg-slate-50 border border-slate-200/60 rounded-lg text-xs font-medium text-slate-700">
                        {p.nome}
                      </span>
                      {idx < resultado.caminho.length - 1 && (
                        <span className="text-slate-300 font-bold">➔</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
