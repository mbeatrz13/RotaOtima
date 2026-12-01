import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import { Ponto } from '../types'

interface MapViewProps {
  pontos: Ponto[]
  rotaCalculada?: Ponto[]
  geometriaRuas?: [number, number][]
  onSelectPonto?: (ponto: Ponto) => void
}

export const MapView: React.FC<MapViewProps> = ({ pontos, rotaCalculada, geometriaRuas }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const layerGroupRef = useRef<L.LayerGroup | null>(null)
  const polylineRef = useRef<L.Polyline | null>(null)

  useEffect(() => {
    if (!mapContainerRef.current) return

    if (!mapInstanceRef.current) {
      const centerLat = pontos.length > 0 ? pontos[0].latitude : -5.1878
      const centerLng = pontos.length > 0 ? pontos[0].longitude : -37.3442

      const map = L.map(mapContainerRef.current).setView([centerLat, centerLng], 14)

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map)

      layerGroupRef.current = L.layerGroup().addTo(map)
      mapInstanceRef.current = map
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!mapInstanceRef.current || !layerGroupRef.current) return

    layerGroupRef.current.clearLayers()
    if (polylineRef.current) {
      polylineRef.current.remove()
      polylineRef.current = null
    }

    const createIcon = (color: string) => {
      return L.divIcon({
        className: 'custom-pin',
        html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 2.5px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.35);"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      })
    }

    const bounds: [number, number][] = []

    pontos.forEach((p) => {
      bounds.push([p.latitude, p.longitude])
      const isStart = rotaCalculada && rotaCalculada[0]?.id === p.id
      const isEnd = rotaCalculada && rotaCalculada[rotaCalculada.length - 1]?.id === p.id
      const isRoute = rotaCalculada && rotaCalculada.some(rp => rp.id === p.id)

      const color = isStart ? '#10B981' : isEnd ? '#EF4444' : isRoute ? '#2563EB' : '#64748B'

      const marker = L.marker([p.latitude, p.longitude], { icon: createIcon(color) })
        .bindPopup(`<strong>${p.nome}</strong><br><span style="font-size: 11px; color: #64748b;">${p.categoria}</span><br><span style="font-size: 11px; color: #94a3b8;">${p.endereco || ''}</span>`)
      
      layerGroupRef.current?.addLayer(marker)
    })

    if (geometriaRuas && geometriaRuas.length > 1) {
      polylineRef.current = L.polyline(geometriaRuas, {
        color: '#2563EB',
        weight: 5,
        opacity: 0.85,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(mapInstanceRef.current)

      mapInstanceRef.current.fitBounds(geometriaRuas, { padding: [40, 40] })
    } else if (rotaCalculada && rotaCalculada.length > 1) {
      const latlngs: [number, number][] = rotaCalculada.map(p => [p.latitude, p.longitude])
      polylineRef.current = L.polyline(latlngs, {
        color: '#2563EB',
        weight: 4,
        opacity: 0.8,
        dashArray: '8, 8'
      }).addTo(mapInstanceRef.current)

      mapInstanceRef.current.fitBounds(latlngs, { padding: [40, 40] })
    } else if (bounds.length > 0) {
      mapInstanceRef.current.fitBounds(bounds, { padding: [40, 40] })
    }
  }, [pontos, rotaCalculada, geometriaRuas])

  return (
    <div className="w-full h-full min-h-[460px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm relative z-0">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  )
}
