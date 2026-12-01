package com.rotas.service;

import com.rotas.dao.PontoDAO;
import com.rotas.dao.TrechoDAO;
import com.rotas.model.Ponto;
import com.rotas.model.RotaResultado;
import com.rotas.model.Trecho;

import java.sql.SQLException;
import java.util.*;

public class RotaService {

    private final PontoDAO pontoDAO = new PontoDAO();
    private final TrechoDAO trechoDAO = new TrechoDAO();
    private final DijkstraService dijkstraService = new DijkstraService();

    public RotaResultado planejarTrajeto(
            int pontoInicialId,
            int pontoFinalId,
            List<Integer> paradasIds,
            String criterio,
            String transito,
            String clima,
            String incidente
    ) throws SQLException {

        List<Ponto> todosOsPontos = pontoDAO.listarTodos();
        Map<Integer, Ponto> mapaPontos = new HashMap<>();
        for (Ponto p : todosOsPontos) {
            mapaPontos.put(p.getId(), p);
        }

        List<Trecho> trechos = trechoDAO.listarTodos();

        Grafo grafo = new Grafo();
        for (Ponto p : todosOsPontos) {
            grafo.adicionarVertice(p.getId());
        }

        for (Trecho t : trechos) {
            double peso = CalculadoraCusto.calcularPeso(t, criterio, transito, clima, incidente);
            grafo.adicionarAresta(t.getOrigemId(), t.getDestinoId(), peso, t.getDistanciaKm(), t.getTempoMinutos());
        }

        List<Integer> sequencia = new ArrayList<>();
        sequencia.add(pontoInicialId);
        if (paradasIds != null) {
            for (Integer paradaId : paradasIds) {
                if (paradaId != null && paradaId > 0 && !sequencia.contains(paradaId)) {
                    sequencia.add(paradaId);
                }
            }
        }
        sequencia.add(pontoFinalId);

        List<Ponto> caminhoFinal = new ArrayList<>();
        double distanciaTotal = 0.0;
        int tempoTotal = 0;

        for (int i = 0; i < sequencia.size() - 1; i++) {
            int origemEtapa = sequencia.get(i);
            int destinoEtapa = sequencia.get(i + 1);

            DijkstraService.ResultadoDijkstra resultadoEtapa = dijkstraService.calcularMenorCaminho(grafo, origemEtapa, destinoEtapa);

            if (resultadoEtapa != null && !resultadoEtapa.getCaminhoIds().isEmpty()) {
                List<Integer> ids = resultadoEtapa.getCaminhoIds();
                for (int j = (i == 0 ? 0 : 1); j < ids.size(); j++) {
                    Ponto p = mapaPontos.get(ids.get(j));
                    if (p != null) caminhoFinal.add(p);
                }
                distanciaTotal += resultadoEtapa.getDistanciaTotalKm();
                tempoTotal += resultadoEtapa.getTempoTotalMinutos();
            } else {
                Ponto pOrigem = mapaPontos.get(origemEtapa);
                Ponto pDestino = mapaPontos.get(destinoEtapa);

                if (pOrigem != null && pDestino != null) {
                    if (i == 0) caminhoFinal.add(pOrigem);
                    caminhoFinal.add(pDestino);

                    double dLat = pDestino.getLatitude() - pOrigem.getLatitude();
                    double dLng = pDestino.getLongitude() - pOrigem.getLongitude();
                    double distKm = Math.max(1.5, Math.round(Math.sqrt(dLat * dLat + dLng * dLng) * 111.0 * 10.0) / 10.0);

                    Trecho trechoSimulado = new Trecho(origemEtapa, destinoEtapa, distKm, (int) Math.round(distKm * 2.2));
                    double pesoTempo = CalculadoraCusto.calcularPeso(trechoSimulado, "tempo", transito, clima, incidente);

                    distanciaTotal += distKm;
                    tempoTotal += (int) Math.round(pesoTempo);
                }
            }
        }

        distanciaTotal = Math.round(distanciaTotal * 10.0) / 10.0;
        String detalhes = "Caminho otimizado pelo Algoritmo de Dijkstra considerando " + 
                          ("tempo".equalsIgnoreCase(criterio) ? "Menor Tempo" : "Menor Distância") + ".";

        return new RotaResultado(caminhoFinal, distanciaTotal, tempoTotal, detalhes);
    }
}
