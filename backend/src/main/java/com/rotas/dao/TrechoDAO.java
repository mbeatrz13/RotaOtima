package com.rotas.dao;

import com.rotas.model.Trecho;
import com.rotas.util.ConnectionFactory;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class TrechoDAO {

    public List<Trecho> listarTodos() throws SQLException {
        String sql = "SELECT id, origem_id, destino_id, distancia_km, tempo_minutos FROM trechos";
        List<Trecho> lista = new ArrayList<>();
        Connection conn = null;
        PreparedStatement stmt = null;
        ResultSet rs = null;

        try {
            conn = ConnectionFactory.getConnection();
            stmt = conn.prepareStatement(sql);
            rs = stmt.executeQuery();

            while (rs.next()) {
                Trecho t = new Trecho(
                    rs.getInt("id"),
                    rs.getInt("origem_id"),
                    rs.getInt("destino_id"),
                    rs.getDouble("distancia_km"),
                    rs.getInt("tempo_minutos")
                );
                lista.add(t);
            }
            return lista;
        } finally {
            ConnectionFactory.close(conn, stmt, rs);
        }
    }

    public void salvar(Trecho trecho) throws SQLException {
        String sql = "INSERT INTO trechos (origem_id, destino_id, distancia_km, tempo_minutos) VALUES (?, ?, ?, ?)";
        Connection conn = null;
        PreparedStatement stmt = null;

        try {
            conn = ConnectionFactory.getConnection();
            stmt = conn.prepareStatement(sql);
            stmt.setInt(1, trecho.getOrigemId());
            stmt.setInt(2, trecho.getDestinoId());
            stmt.setDouble(3, trecho.getDistanciaKm());
            stmt.setInt(4, trecho.getTempoMinutos());
            stmt.executeUpdate();
        } finally {
            ConnectionFactory.close(conn, stmt);
        }
    }
}
