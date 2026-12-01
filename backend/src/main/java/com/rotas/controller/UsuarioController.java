package com.rotas.controller;

import com.rotas.dao.UsuarioDAO;
import com.rotas.model.Usuario;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioDAO usuarioDAO = new UsuarioDAO();

    public static class LoginRequest {
        private String nome;
        private String email;

        public String getNome() { return nome; }
        public void setNome(String nome) { this.nome = nome; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginOuCadastrar(@RequestBody LoginRequest request) {
        try {
            if (request.getEmail() == null || request.getEmail().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("O e-mail é obrigatório.");
            }
            String nome = (request.getNome() != null && !request.getNome().trim().isEmpty())
                    ? request.getNome().trim()
                    : "Usuário";

            Usuario usuario = usuarioDAO.buscarOuCadastrar(nome, request.getEmail().trim());
            return ResponseEntity.ok(usuario);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Erro ao processar login: " + e.getMessage());
        }
    }
}
