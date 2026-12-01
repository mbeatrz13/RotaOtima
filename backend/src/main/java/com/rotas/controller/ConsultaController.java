package com.rotas.controller;

import com.rotas.dao.ConsultaDAO;
import com.rotas.model.ViagemHistorico;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/consultas")
public class ConsultaController {

    private final ConsultaDAO consultaDAO = new ConsultaDAO();

    @GetMapping("/analises")
    public ResponseEntity<List<ViagemHistorico>> buscarAnalises(
            @RequestParam(defaultValue = "1") int usuarioId,
            @RequestParam(defaultValue = "todos") String diaSemana,
            @RequestParam(defaultValue = "todos") String clima,
            @RequestParam(defaultValue = "recentes") String ordenacao
    ) {
        try {
            List<ViagemHistorico> resultados = consultaDAO.consultarComFiltros(usuarioId, diaSemana, clima, ordenacao);
            return ResponseEntity.ok(resultados);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
