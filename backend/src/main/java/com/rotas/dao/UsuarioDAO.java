package com.rotas.dao;

import com.rotas.model.Usuario;
import com.rotas.util.ConnectionFactory;

import java.sql.*;

public class UsuarioDAO {

    public Usuario buscarOuCadastrar(String nome, String email) throws SQLException {
        String sqlBusca = "SELECT id, nome, email FROM usuarios WHERE email = ?";
        Connection conn = null;
        PreparedStatement stmt = null;
        ResultSet rs = null;

        try {
            conn = ConnectionFactory.getConnection();
            stmt = conn.prepareStatement(sqlBusca);
            stmt.setString(1, email);
            rs = stmt.executeQuery();

            if (rs.next()) {
                return new Usuario(rs.getInt("id"), rs.getString("nome"), rs.getString("email"));
            }

            String sqlInsert = "INSERT INTO usuarios (nome, email) VALUES (?, ?)";
            try (PreparedStatement stmtInsert = conn.prepareStatement(sqlInsert, Statement.RETURN_GENERATED_KEYS)) {
                stmtInsert.setString(1, nome);
                stmtInsert.setString(2, email);
                stmtInsert.executeUpdate();

                try (ResultSet generatedKeys = stmtInsert.getGeneratedKeys()) {
                    if (generatedKeys.next()) {
                        return new Usuario(generatedKeys.getInt(1), nome, email);
                    }
                }
            }
        } finally {
            ConnectionFactory.close(conn, stmt, rs);
        }
        return new Usuario(1, nome, email);
    }
}
