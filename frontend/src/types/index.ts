export interface Ponto {
  id: number
  nome: string
  categoria: string
  endereco?: string
  latitude: number
  longitude: number
}

export type CriterioOtimizacao = "tempo" | "distancia"
export type ModoTransporte = "carro" | "pedestre"

export type NivelTransito = "livre" | "moderado" | "intenso"
export type Clima = "limpo" | "chuva_leve" | "tempestade"
export type Incidente = "nenhum" | "acidente" | "obras"

export interface CondicoesTempoReal {
  transito: NivelTransito
  clima: Clima
  incidente: Incidente
}

export interface RotaResultado {
  caminho: Ponto[]
  distanciaKm: number
  tempoMinutos: number
  detalhes: string
  geometriaRuas?: [number, number][]
}

export interface ViagemHistorico {
  id: number
  usuarioId: number
  origem: string
  destino: string
  paradas: string[]
  distanciaKm: number
  tempoMinutos: number
  diaSemana: string
  clima: string
  transito: string
  incidente: string
  data: string
}

export interface Usuario {
  id: number
  nome: string
  email: string
}
