package com.rotas.service;

import java.util.*;

public class DijkstraService {

    public static class ResultadoDijkstra {
        private final List<Integer> caminhoIds;
        private final double distanciaTotalKm;
        private final int tempoTotalMinutos;

        public ResultadoDijkstra(List<Integer> caminhoIds, double distanciaTotalKm, int tempoTotalMinutos) {
            this.caminhoIds = caminhoIds;
            this.distanciaTotalKm = distanciaTotalKm;
            this.tempoTotalMinutos = tempoTotalMinutos;
        }

        public List<Integer> getCaminhoIds() { return caminhoIds; }
        public double getDistanciaTotalKm() { return distanciaTotalKm; }
        public int getTempoTotalMinutos() { return tempoTotalMinutos; }
    }

    private static class ElementoFila implements Comparable<ElementoFila> {
        final int verticeId;
        final double distanciaAcumulada;

        ElementoFila(int verticeId, double distanciaAcumulada) {
            this.verticeId = verticeId;
            this.distanciaAcumulada = distanciaAcumulada;
        }

        @Override
        public int compareTo(ElementoFila outro) {
            return Double.compare(this.distanciaAcumulada, outro.distanciaAcumulada);
        }
    }

    public ResultadoDijkstra calcularMenorCaminho(Grafo grafo, int origemId, int destinoId) {
        Map<Integer, Double> distancias = new HashMap<>();
        Map<Integer, Integer> antecessores = new HashMap<>();
        Map<Integer, Double> distanciaKmAcumulada = new HashMap<>();
        Map<Integer, Integer> tempoMinutosAcumulado = new HashMap<>();

        for (int v : grafo.getVertices()) {
            distancias.put(v, Double.POSITIVE_INFINITY);
            distanciaKmAcumulada.put(v, 0.0);
            tempoMinutosAcumulado.put(v, 0);
        }

        distancias.put(origemId, 0.0);
        PriorityQueue<ElementoFila> fila = new PriorityQueue<>();
        fila.add(new ElementoFila(origemId, 0.0));

        Set<Integer> visitados = new HashSet<>();

        while (!fila.isEmpty()) {
            ElementoFila atual = fila.poll();
            int u = atual.verticeId;

            if (u == destinoId) {
                break;
            }

            if (!visitados.add(u)) {
                continue;
            }

            for (Grafo.Aresta aresta : grafo.getAdjacencias(u)) {
                int v = aresta.getDestinoId();
                double peso = aresta.getPeso();
                double novaDistancia = distancias.get(u) + peso;

                if (novaDistancia < distancias.getOrDefault(v, Double.POSITIVE_INFINITY)) {
                    distancias.put(v, novaDistancia);
                    antecessores.put(v, u);
                    distanciaKmAcumulada.put(v, distanciaKmAcumulada.get(u) + aresta.getDistanciaKm());
                    tempoMinutosAcumulado.put(v, tempoMinutosAcumulado.get(u) + aresta.getTempoMinutos());
                    fila.add(new ElementoFila(v, novaDistancia));
                }
            }
        }

        if (!antecessores.containsKey(destinoId) && origemId != destinoId) {
            return null;
        }

        List<Integer> caminho = new LinkedList<>();
        Integer passo = destinoId;
        while (passo != null) {
            caminho.add(0, passo);
            passo = antecessores.get(passo);
        }

        double km = distanciaKmAcumulada.getOrDefault(destinoId, 0.0);
        int tempo = tempoMinutosAcumulado.getOrDefault(destinoId, 0);

        return new ResultadoDijkstra(caminho, km, tempo);
    }
}
