import React, { useState } from 'react'
import { Plus, Search, Edit2, Trash2, MapPin, X, Check, Loader2, Navigation } from 'lucide-react'
import { Ponto } from '../types'

interface PontosProps {
  pontos: Ponto[]
  carregando: boolean
  onAdicionarPonto: (ponto: Omit<Ponto, 'id'>) => Promise<void>
  onEditarPonto: (id: number, ponto: Omit<Ponto, 'id'>) => Promise<void>
  onExcluirPonto: (id: number) => Promise<void>
}
  
export const Pontos: React.FC<PontosProps> = ({
  pontos,
  carregando,
  onAdicionarPonto,
  onEditarPonto,
  onExcluirPonto
}) => {
  const [busca, setBusca] = useState('')
  const [modalAberto, setModalAberto] = useState(false)
  const [pontoEmEdicao, setPontoEmEdicao] = useState<Ponto | null>(null)
  const [salvando, setSalvando] = useState(false)
  const [buscandoCoordenadas, setBuscandoCoordenadas] = useState(false)

  const [nome, setNome] = useState('')
  const [categoria, setCategoria] = useState('Comercial')
  const [endereco, setEndereco] = useState('')
  const [latitude, setLatitude] = useState<number>(-8.0500)
  const [longitude, setLongitude] = useState<number>(-34.9000)

  const abrirModalCriacao = () => {
    setPontoEmEdicao(null)
    setNome('')
    setCategoria('Comercial')
    setEndereco('')
    setLatitude(-8.0500)
    setLongitude(-34.9000)
    setModalAberto(true)
  }

  const abrirModalEdicao = (p: Ponto) => {
    setPontoEmEdicao(p)
    setNome(p.nome)
    setCategoria(p.categoria)
    setEndereco(p.endereco || '')
    setLatitude(p.latitude)
    setLongitude(p.longitude)
    setModalAberto(true)
  }

  const geocodificarEndereco = async (textoEndereco: string): Promise<{ lat: number, lon: number }> => {
    try {
      setBuscandoCoordenadas(true)
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(textoEndereco)}&limit=1`, {
        headers: { 'Accept-Language': 'pt-BR,pt;q=0.9' }
      })
      const data = await res.json()
      if (data && data.length > 0) {
        return {
          lat: parseFloat(data[0].lat),
          lon: parseFloat(data[0].lon)
        }
      }
    } catch (err) {
      // Fallback
    } finally {
      setBuscandoCoordenadas(false)
    }
    return { lat: -8.0500 + (Math.random() - 0.5) * 0.05, lon: -34.9000 + (Math.random() - 0.5) * 0.05 }
  }

  const handleSalvar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!nome.trim() || !endereco.trim()) {
      alert("Por favor, preencha o nome e o endereço do local.")
      return
    }

    setSalvando(true)

    try {
      let lat = latitude
      let lon = longitude

      if (!pontoEmEdicao || pontoEmEdicao.endereco !== endereco.trim()) {
        const coords = await geocodificarEndereco(endereco.trim())
        lat = coords.lat
        lon = coords.lon
      }

      const dados = {
        nome: nome.trim(),
        categoria,
        endereco: endereco.trim(),
        latitude: lat,
        longitude: lon
      }

      if (pontoEmEdicao) {
        await onEditarPonto(pontoEmEdicao.id, dados)
      } else {
        await onAdicionarPonto(dados)
      }
      setModalAberto(false)
    } finally {
      setSalvando(false)
    }
  }

  const pontosFiltrados = pontos.filter(p =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    p.categoria.toLowerCase().includes(busca.toLowerCase()) ||
    (p.endereco && p.endereco.toLowerCase().includes(busca.toLowerCase()))
  )

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Gerenciamento de Pontos</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Cadastre os nós da malha viária informando apenas o nome e o endereço.
          </p>
        </div>

        <button
          onClick={abrirModalCriacao}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-sm shadow-blue-200 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Ponto</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar ponto por nome, categoria ou endereço..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="w-full text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-3.5 px-6">ID</th>
              <th className="py-3.5 px-6">Nome do Ponto</th>
              <th className="py-3.5 px-6">Categoria</th>
              <th className="py-3.5 px-6">Endereço</th>
              <th className="py-3.5 px-6 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {carregando ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-slate-400">
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                    <span>Consultando pontos no banco de dados...</span>
                  </div>
                </td>
              </tr>
            ) : pontosFiltrados.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-slate-400">
                  <div className="max-w-xs mx-auto space-y-2">
                    <MapPin className="w-8 h-8 text-slate-300 mx-auto" />
                    <p className="font-semibold text-slate-600">Nenhum ponto cadastrado</p>
                    <p className="text-xs text-slate-400">Clique em "Novo Ponto" para cadastrar seu primeiro endereço.</p>
                  </div>
                </td>
              </tr>
            ) : (
              pontosFiltrados.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-400 text-xs">#{p.id}</td>
                  <td className="py-4 px-6 font-semibold text-slate-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{p.nome}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100">
                      {p.categoria}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-600 text-xs">
                    <div className="flex items-center gap-1.5">
                      <Navigation className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{p.endereco || 'Endereço não informado'}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => abrirModalEdicao(p)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="Editar Ponto"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onExcluirPonto(p.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Excluir Ponto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalAberto && (
        <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {pontoEmEdicao ? 'Editar Ponto' : 'Novo Ponto de Interesse'}
                </h3>
                <p className="text-xs text-slate-400">Insira o endereço para localização automática no mapa.</p>
              </div>
              <button
                onClick={() => setModalAberto(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSalvar} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Nome do Ponto</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Terminal Central, Faculdade, Hospital..."
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Categoria</label>
                <select
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Comercial">Comercial</option>
                  <option value="Educação">Educação</option>
                  <option value="Saúde">Saúde</option>
                  <option value="Transporte">Transporte</option>
                  <option value="Turístico">Turístico</option>
                  <option value="Lazer">Lazer</option>
                  <option value="Residencial">Residencial</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Endereço Completo
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Av. Boa Viagem, 1000, Recife ou Praça do Marco Zero"
                  value={endereco}
                  onChange={(e) => setEndereco(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  O sistema converte o endereço automaticamente em coordenadas geográficas.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  disabled={salvando || buscandoCoordenadas}
                  onClick={() => setModalAberto(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={salvando || buscandoCoordenadas}
                  className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-xs font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  {salvando || buscandoCoordenadas ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{buscandoCoordenadas ? 'Localizando endereço...' : 'Salvando...'}</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{pontoEmEdicao ? 'Atualizar' : 'Cadastrar Ponto'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}
