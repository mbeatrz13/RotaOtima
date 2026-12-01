package com.rotas.controller;

import com.rotas.dao.PontoDAO;
import com.rotas.model.Ponto;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pontos")
public class PontoController {

    private final PontoDAO pontoDAO = new PontoDAO();

    @GetMapping
    public ResponseEntity<List<Ponto>> listarTodos() {
        try {
            List<Ponto> pontos = pontoDAO.listarTodos();
            return ResponseEntity.ok(pontos);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Ponto> buscarPorId(@PathVariable int id) {
        try {
            Ponto ponto = pontoDAO.buscarPorId(id);
            if (ponto != null) {
                return ResponseEntity.ok(ponto);
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping
    public ResponseEntity<?> criar(@RequestBody Ponto ponto) {
        try {
            if (ponto.getNome() == null || ponto.getNome().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("O nome do ponto é obrigatório.");
            }
            Ponto criado = pontoDAO.inserir(ponto);
            return ResponseEntity.ok(criado);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Erro ao criar ponto: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> atualizar(@PathVariable int id, @RequestBody Ponto ponto) {
        try {
            ponto.setId(id);
            pontoDAO.atualizar(ponto);
            return ResponseEntity.ok(ponto);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Erro ao atualizar ponto: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(@PathVariable int id) {
        try {
            pontoDAO.excluir(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Erro ao excluir ponto: " + e.getMessage());
        }
    }
}
