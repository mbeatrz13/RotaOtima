package com.rotas.service;

import java.util.*;

public class Grafo {

    public static class Aresta {
        private final int destinoId;
        private final double peso;
        private final double distanciaKm;
        private final int tempoMinutos;

        public Aresta(int destinoId, double peso, double distanciaKm, int tempoMinutos) {
            this.destinoId = destinoId;
            this.peso = peso;
            this.distanciaKm = distanciaKm;
            this.tempoMinutos = tempoMinutos;
        }

        public int getDestinoId() { return destinoId; }
        public double getPeso() { return peso; }
        public double getDistanciaKm() { return distanciaKm; }
        public int getTempoMinutos() { return tempoMinutos; }
    }

    private final Map<Integer, List<Aresta>> adjacencias = new HashMap<>();

    public void adicionarVertice(int pontoId) {
        adjacencias.putIfAbsent(pontoId, new ArrayList<>());
    }

    public void adicionarAresta(int origemId, int destinoId, double peso, double distanciaKm, int tempoMinutos) {
        adicionarVertice(origemId);
        adicionarVertice(destinoId);
        adjacencias.get(origemId).add(new Aresta(destinoId, peso, distanciaKm, tempoMinutos));
    }

    public List<Aresta> getAdjacencias(int pontoId) {
        return adjacencias.getOrDefault(pontoId, Collections.emptyList());
    }

    public Set<Integer> getVertices() {
        return adjacencias.keySet();
    }
}
