package com.rotas.controller;

import com.rotas.dao.ConsultaDAO;
import com.rotas.model.RotaResultado;
import com.rotas.model.ViagemHistorico;
import com.rotas.service.RotaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rotas")
public class RotaController {

    private final RotaService rotaService = new RotaService();
    private final ConsultaDAO consultaDAO = new ConsultaDAO();

    public static class CondicoesRequest {
        private String transito;
        private String clima;
        private String incidente;

        public String getTransito() { return transito; }
        public void setTransito(String transito) { this.transito = transito; }
        public String getClima() { return clima; }
        public void setClima(String clima) { this.clima = clima; }
        public String getIncidente() { return incidente; }
        public void setIncidente(String incidente) { this.incidente = incidente; }
    }

    public static class CalcularRotaRequest {
        private int pontoInicialId;
        private int pontoFinalId;
        private List<Integer> paradasIds;
        private String criterio;
        private CondicoesRequest condicoes;

        public int getPontoInicialId() { return pontoInicialId; }
        public void setPontoInicialId(int pontoInicialId) { this.pontoInicialId = pontoInicialId; }
        public int getPontoFinalId() { return pontoFinalId; }
        public void setPontoFinalId(int pontoFinalId) { this.pontoFinalId = pontoFinalId; }
        public List<Integer> getParadasIds() { return paradasIds; }
        public void setParadasIds(List<Integer> paradasIds) { this.paradasIds = paradasIds; }
        public String getCriterio() { return criterio; }
        public void setCriterio(String criterio) { this.criterio = criterio; }
        public CondicoesRequest getCondicoes() { return condicoes; }
        public void setCondicoes(CondicoesRequest condicoes) { this.condicoes = condicoes; }
    }

    @PostMapping("/calcular")
    public ResponseEntity<?> calcularRota(@RequestBody CalcularRotaRequest request) {
        try {
            String transito = (request.getCondicoes() != null && request.getCondicoes().getTransito() != null)
                    ? request.getCondicoes().getTransito() : "livre";
            String clima = (request.getCondicoes() != null && request.getCondicoes().getClima() != null)
                    ? request.getCondicoes().getClima() : "limpo";
            String incidente = (request.getCondicoes() != null && request.getCondicoes().getIncidente() != null)
                    ? request.getCondicoes().getIncidente() : "nenhum";

            RotaResultado resultado = rotaService.planejarTrajeto(
                    request.getPontoInicialId(),
                    request.getPontoFinalId(),
                    request.getParadasIds(),
                    request.getCriterio(),
                    transito,
                    clima,
                    incidente
            );

            return ResponseEntity.ok(resultado);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Erro ao calcular rota via Dijkstra: " + e.getMessage());
        }
    }

    @PostMapping("/salvar")
    public ResponseEntity<?> salvarRota(@RequestBody ViagemHistorico viagem) {
        try {
            ViagemHistorico salva = consultaDAO.salvarViagem(viagem);
            return ResponseEntity.ok(salva);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Erro ao salvar rota no histórico: " + e.getMessage());
        }
    }
}
