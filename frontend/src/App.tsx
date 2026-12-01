import { useState, useEffect } from 'react'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { RoutePlanner } from './pages/RoutePlanner'
import { Pontos } from './pages/Pontos'
import { Analises } from './pages/Analises'
import { Login } from './pages/Login'
import { Ponto, ViagemHistorico, RotaResultado, CondicoesTempoReal, Usuario } from './types'
import { 
  listarPontos, 
  criarPonto, 
  atualizarPonto, 
  excluirPonto, 
  salvarRotaNoPerfil,
  buscarAnalisesConsultas
} from './services/api'

export default function App() {
  const [usuario, setUsuario] = useState<Usuario | null>(() => {
    const salvo = localStorage.getItem('rotaotima_usuario')
    return salvo ? JSON.parse(salvo) : null
  })

  const [activeTab, setActiveTab] = useState<'planejador' | 'analises' | 'pontos'>('planejador')
  const [pontos, setPontos] = useState<Ponto[]>([])
  
  const [historico, setHistorico] = useState<ViagemHistorico[]>(() => {
    const salvo = localStorage.getItem('rotaotima_historico')
    return salvo ? JSON.parse(salvo) : []
  })

  const [carregandoPontos, setCarregandoPontos] = useState(false)

  useEffect(() => {
    if (!usuario) return

    async function carregarDadosIniciais() {
      setCarregandoPontos(true)
      try {
        const dadosPontos = await listarPontos()
        if (dadosPontos && dadosPontos.length > 0) {
          setPontos(dadosPontos)
        }
      } catch {
        // Fallback
      } finally {
        setCarregandoPontos(false)
      }

      try {
        const dadosHistorico = await buscarAnalisesConsultas(usuario.id, 'todos', 'todos', 'recentes')
        if (dadosHistorico && dadosHistorico.length > 0) {
          setHistorico(dadosHistorico)
          localStorage.setItem('rotaotima_historico', JSON.stringify(dadosHistorico))
        }
      } catch {
        // Fallback
      }
    }

    carregarDadosIniciais()
  }, [usuario])

  const handleLoginSucesso = (usr: Usuario) => {
    setUsuario(usr)
    localStorage.setItem('rotaotima_usuario', JSON.stringify(usr))
  }

  const handleLogout = () => {
    setUsuario(null)
    localStorage.removeItem('rotaotima_usuario')
  }

  const handleAdicionarPonto = async (novoPonto: Omit<Ponto, 'id'>) => {
    try {
      const salvo = await criarPonto(novoPonto)
      setPontos(prev => [...prev, salvo])
    } catch {
      const id = pontos.length > 0 ? Math.max(...pontos.map(p => p.id)) + 1 : 1
      setPontos(prev => [...prev, { id, ...novoPonto }])
    }
  }

  const handleEditarPonto = async (id: number, pontoAtualizado: Omit<Ponto, 'id'>) => {
    try {
      const atualizado = await atualizarPonto(id, pontoAtualizado)
      setPontos(prev => prev.map(p => (p.id === id ? atualizado : p)))
    } catch {
      setPontos(prev => prev.map(p => (p.id === id ? { id, ...pontoAtualizado } : p)))
    }
  }

  const handleExcluirPonto = async (id: number) => {
    if (!confirm("Tem certeza que deseja excluir este ponto de interesse?")) {
      return
    }
    try {
      await excluirPonto(id)
      setPontos(prev => prev.filter(p => p.id !== id))
    } catch {
      setPontos(prev => prev.filter(p => p.id !== id))
    }
  }

  const handleSalvarViagem = async (
    resultado: RotaResultado,
    origem: string,
    destino: string,
    paradas: string[],
    condicoes: CondicoesTempoReal
  ) => {
    if (!usuario) return

    const dias = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado']
    const diaAtual = dias[new Date().getDay()]
    const dataFormatada = new Date().toLocaleDateString('pt-BR')

    const novaViagemPayload: Omit<ViagemHistorico, 'id'> = {
      usuarioId: usuario.id,
      origem,
      destino,
      paradas: paradas || [],
      distanciaKm: resultado.distanciaKm,
      tempoMinutos: resultado.tempoMinutos,
      diaSemana: diaAtual,
      clima: 'Limpo',
      transito: 'Livre',
      incidente: 'Nenhum',
      data: dataFormatada
    }

    try {
      const viagemSalva = await salvarRotaNoPerfil(novaViagemPayload)
      const novoHistorico = [viagemSalva, ...historico]
      setHistorico(novoHistorico)
      localStorage.setItem('rotaotima_historico', JSON.stringify(novoHistorico))
    } catch {
      const localViagem: ViagemHistorico = {
        id: historico.length + 1,
        ...novaViagemPayload
      }
      const novoHistorico = [localViagem, ...historico]
      setHistorico(novoHistorico)
      localStorage.setItem('rotaotima_historico', JSON.stringify(novoHistorico))
    }
  }

  if (!usuario) {
    return <Login onLoginSucesso={handleLoginSucesso} />
  }

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          currentTab={activeTab} 
          usuario={usuario} 
          onLogout={handleLogout} 
        />

        <main className="flex-1">
          {activeTab === 'planejador' && (
            <RoutePlanner 
              pontos={pontos} 
              onSalvarViagem={handleSalvarViagem}
              onNavegarParaPontos={() => setActiveTab('pontos')}
            />
          )}

          {activeTab === 'pontos' && (
            <Pontos
              pontos={pontos}
              carregando={carregandoPontos}
              onAdicionarPonto={handleAdicionarPonto}
              onEditarPonto={handleEditarPonto}
              onExcluirPonto={handleExcluirPonto}
            />
          )}

          {activeTab === 'analises' && (
            <Analises usuario={usuario} historico={historico} />
          )}
        </main>
      </div>
    </div>
  )
}
