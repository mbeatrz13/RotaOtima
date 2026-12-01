import { Ponto, ModoTransporte } from '../types'

export interface RespostaOSRM {
  geometriaRuas: [number, number][]
  distanciaKm: number
  tempoMinutos: number
}

export async function buscarTrajetoRuasReais(
  pontos: Ponto[],
  modo: ModoTransporte = 'carro'
): Promise<RespostaOSRM | null> {
  if (!pontos || pontos.length < 2) return null

  const coordenadasParam = pontos
    .map(p => `${p.longitude},${p.latitude}`)
    .join(';')

  const url = `https://router.project-osrm.org/route/v1/driving/${coordenadasParam}?overview=full&geometries=geojson`

  try {
    const res = await fetch(url)
    if (!res.ok) return null

    const data = await res.json()
    if (data.code !== 'Ok' || !data.routes || data.routes.length === 0) {
      return null
    }

    const rotaPrincipal = data.routes[0]

    const geometriaRuas: [number, number][] = rotaPrincipal.geometry.coordinates.map(
      (coord: [number, number]) => [coord[1], coord[0]]
    )

    const distanciaKm = Math.round((rotaPrincipal.distance / 1000) * 10) / 10

    let tempoMinutos = 0

    if (modo === 'pedestre') {
      tempoMinutos = Math.max(2, Math.round(distanciaKm * 12.5))
    } else {
      tempoMinutos = Math.max(1, Math.round(rotaPrincipal.duration / 60))
    }

    return {
      geometriaRuas,
      distanciaKm,
      tempoMinutos
    }
  } catch (error) {
    return null
  }
}
