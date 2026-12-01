package com.rotas.dao;

import com.rotas.model.Ponto;
import com.rotas.util.ConnectionFactory;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class PontoDAO {

    public Ponto inserir(Ponto ponto) throws SQLException {
        String sql = "INSERT INTO pontos (nome, categoria, endereco, latitude, longitude) VALUES (?, ?, ?, ?, ?)";
        Connection conn = null;
        PreparedStatement stmt = null;
        ResultSet rs = null;

        try {
            conn = ConnectionFactory.getConnection();
            stmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            stmt.setString(1, ponto.getNome());
            stmt.setString(2, ponto.getCategoria());
            stmt.setString(3, ponto.getEndereco() != null ? ponto.getEndereco() : "");
            stmt.setDouble(4, ponto.getLatitude());
            stmt.setDouble(5, ponto.getLongitude());
            stmt.executeUpdate();

            rs = stmt.getGeneratedKeys();
            if (rs.next()) {
                ponto.setId(rs.getInt(1));
            }
            return ponto;
        } finally {
            ConnectionFactory.close(conn, stmt, rs);
        }
    }

    public List<Ponto> listarTodos() throws SQLException {
        String sql = "SELECT id, nome, categoria, endereco, latitude, longitude FROM pontos ORDER BY id ASC";
        List<Ponto> lista = new ArrayList<>();
        Connection conn = null;
        PreparedStatement stmt = null;
        ResultSet rs = null;

        try {
            conn = ConnectionFactory.getConnection();
            stmt = conn.prepareStatement(sql);
            rs = stmt.executeQuery();

            while (rs.next()) {
                Ponto p = new Ponto(
                    rs.getInt("id"),
                    rs.getString("nome"),
                    rs.getString("categoria"),
                    rs.getString("endereco"),
                    rs.getDouble("latitude"),
                    rs.getDouble("longitude")
                );
                lista.add(p);
            }
            return lista;
        } finally {
            ConnectionFactory.close(conn, stmt, rs);
        }
    }

    public Ponto buscarPorId(int id) throws SQLException {
        String sql = "SELECT id, nome, categoria, endereco, latitude, longitude FROM pontos WHERE id = ?";
        Connection conn = null;
        PreparedStatement stmt = null;
        ResultSet rs = null;

        try {
            conn = ConnectionFactory.getConnection();
            stmt = conn.prepareStatement(sql);
            stmt.setInt(1, id);
            rs = stmt.executeQuery();

            if (rs.next()) {
                return new Ponto(
                    rs.getInt("id"),
                    rs.getString("nome"),
                    rs.getString("categoria"),
                    rs.getString("endereco"),
                    rs.getDouble("latitude"),
                    rs.getDouble("longitude")
                );
            }
            return null;
        } finally {
            ConnectionFactory.close(conn, stmt, rs);
        }
    }

    public void atualizar(Ponto ponto) throws SQLException {
        String sql = "UPDATE pontos SET nome = ?, categoria = ?, endereco = ?, latitude = ?, longitude = ? WHERE id = ?";
        Connection conn = null;
        PreparedStatement stmt = null;

        try {
            conn = ConnectionFactory.getConnection();
            stmt = conn.prepareStatement(sql);
            stmt.setString(1, ponto.getNome());
            stmt.setString(2, ponto.getCategoria());
            stmt.setString(3, ponto.getEndereco() != null ? ponto.getEndereco() : "");
            stmt.setDouble(4, ponto.getLatitude());
            stmt.setDouble(5, ponto.getLongitude());
            stmt.setInt(6, ponto.getId());
            stmt.executeUpdate();
        } finally {
            ConnectionFactory.close(conn, stmt);
        }
    }

    public void excluir(int id) throws SQLException {
        String sql = "DELETE FROM pontos WHERE id = ?";
        Connection conn = null;
        PreparedStatement stmt = null;

        try {
            conn = ConnectionFactory.getConnection();
            stmt = conn.prepareStatement(sql);
            stmt.setInt(1, id);
            stmt.executeUpdate();
        } finally {
            ConnectionFactory.close(conn, stmt);
        }
    }
}
