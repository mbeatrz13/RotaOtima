import { Ponto, CondicoesTempoReal, CriterioOtimizacao, RotaResultado, ViagemHistorico, Usuario } from '../types'

const API_BASE_URL = 'http://localhost:8085/api'

export async function loginOuCadastrarUsuario(nome: string, email: string): Promise<Usuario> {
  const res = await fetch(`${API_BASE_URL}/usuarios/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, email })
  })
  if (!res.ok) {
    throw new Error('Falha ao autenticar usuário no banco de dados.')
  }
  return res.json()
}

export async function listarPontos(): Promise<Ponto[]> {
  const res = await fetch(`${API_BASE_URL}/pontos`)
  if (!res.ok) {
    throw new Error('Erro ao buscar pontos do banco.')
  }
  return res.json()
}

export async function criarPonto(ponto: Omit<Ponto, 'id'>): Promise<Ponto> {
  const res = await fetch(`${API_BASE_URL}/pontos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ponto)
  })
  if (!res.ok) {
    throw new Error('Erro ao salvar ponto no banco.')
  }
  return res.json()
}

export async function atualizarPonto(id: number, ponto: Omit<Ponto, 'id'>): Promise<Ponto> {
  const res = await fetch(`${API_BASE_URL}/pontos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ponto)
  })
  if (!res.ok) {
    throw new Error('Erro ao atualizar ponto no banco.')
  }
  return res.json()
}

export async function excluirPonto(id: number): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/pontos/${id}`, {
    method: 'DELETE'
  })
  if (!res.ok) {
    throw new Error('Erro ao excluir ponto no banco.')
  }
}

export interface RequisicaoRota {
  pontoInicialId: number
  pontoFinalId: number
  paradasIds: number[]
  criterio: CriterioOtimizacao
  condicoes: CondicoesTempoReal
}

export async function calcularMelhorTrajeto(requisicao: RequisicaoRota): Promise<RotaResultado> {
  const res = await fetch(`${API_BASE_URL}/rotas/calcular`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requisicao)
  })
  if (!res.ok) {
    throw new Error('Erro ao calcular rota via Dijkstra no servidor.')
  }
  return res.json()
}

export async function salvarRotaNoPerfil(dadosViagem: Omit<ViagemHistorico, 'id'>): Promise<ViagemHistorico> {
  const res = await fetch(`${API_BASE_URL}/rotas/salvar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dadosViagem)
  })
  if (!res.ok) {
    throw new Error('Erro ao salvar rota no histórico do usuário.')
  }
  return res.json()
}

export async function buscarAnalisesConsultas(
  usuarioId: number,
  diaSemana: string,
  clima: string,
  ordenacao: string
): Promise<ViagemHistorico[]> {
  const params = new URLSearchParams({
    usuarioId: usuarioId.toString(),
    diaSemana,
    clima,
    ordenacao
  })
  const res = await fetch(`${API_BASE_URL}/consultas/analises?${params.toString()}`)
  if (!res.ok) {
    throw new Error('Erro ao carregar relatório analítico do banco.')
  }
  return res.json()
}
