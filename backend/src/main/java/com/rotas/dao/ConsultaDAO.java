package com.rotas.dao;

import com.rotas.model.ViagemHistorico;
import com.rotas.util.ConnectionFactory;

import java.sql.*;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class ConsultaDAO {

    public ViagemHistorico salvarViagem(ViagemHistorico v) throws SQLException {
        String sql = "INSERT INTO viagens_historico (usuario_id, origem_nome, destino_nome, paradas, distancia_km, tempo_minutos, dia_semana, clima, transito, incidente, data_criacao) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        Connection conn = null;
        PreparedStatement stmt = null;
        ResultSet rs = null;

        try {
            conn = ConnectionFactory.getConnection();
            stmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            stmt.setInt(1, v.getUsuarioId() > 0 ? v.getUsuarioId() : 1);
            stmt.setString(2, v.getOrigem() != null ? v.getOrigem() : "Origem");
            stmt.setString(3, v.getDestino() != null ? v.getDestino() : "Destino");
            
            String paradasStr = (v.getParadas() != null && !v.getParadas().isEmpty()) 
                    ? String.join(", ", v.getParadas()) 
                    : "";
            stmt.setString(4, paradasStr);

            stmt.setDouble(5, v.getDistanciaKm());
            stmt.setInt(6, v.getTempoMinutos());
            stmt.setString(7, v.getDiaSemana() != null ? v.getDiaSemana() : "Segunda-feira");
            stmt.setString(8, v.getClima() != null ? v.getClima() : "Limpo");
            stmt.setString(9, v.getTransito() != null ? v.getTransito() : "Livre");
            stmt.setString(10, v.getIncidente() != null ? v.getIncidente() : "Nenhum");
            stmt.setString(11, v.getData() != null ? v.getData() : "");
            stmt.executeUpdate();

            rs = stmt.getGeneratedKeys();
            if (rs.next()) {
                v.setId(rs.getInt(1));
            }
            return v;
        } finally {
            ConnectionFactory.close(conn, stmt, rs);
        }
    }

    public List<ViagemHistorico> consultarComFiltros(int usuarioId, String diaSemana, String clima, String ordenacao) throws SQLException {
        StringBuilder sql = new StringBuilder("SELECT id, usuario_id, origem_nome, destino_nome, paradas, distancia_km, tempo_minutos, dia_semana, clima, transito, incidente, data_criacao FROM viagens_historico WHERE (usuario_id = ? OR usuario_id = 1)");

        if (diaSemana != null && !diaSemana.equalsIgnoreCase("todos")) {
            sql.append(" AND dia_semana = ?");
        }
        if (clima != null && !clima.equalsIgnoreCase("todos")) {
            sql.append(" AND clima = ?");
        }

        if ("rapidas".equalsIgnoreCase(ordenacao)) {
            sql.append(" ORDER BY tempo_minutos ASC");
        } else if ("longas".equalsIgnoreCase(ordenacao)) {
            sql.append(" ORDER BY distancia_km DESC");
        } else {
            sql.append(" ORDER BY id DESC");
        }

        List<ViagemHistorico> lista = new ArrayList<>();
        Connection conn = null;
        PreparedStatement stmt = null;
        ResultSet rs = null;

        try {
            conn = ConnectionFactory.getConnection();
            stmt = conn.prepareStatement(sql.toString());

            int paramIndex = 1;
            stmt.setInt(paramIndex++, usuarioId > 0 ? usuarioId : 1);

            if (diaSemana != null && !diaSemana.equalsIgnoreCase("todos")) {
                stmt.setString(paramIndex++, diaSemana);
            }
            if (clima != null && !clima.equalsIgnoreCase("todos")) {
                stmt.setString(paramIndex++, clima);
            }

            rs = stmt.executeQuery();
            while (rs.next()) {
                ViagemHistorico v = new ViagemHistorico();
                v.setId(rs.getInt("id"));
                v.setUsuarioId(rs.getInt("usuario_id"));
                v.setOrigem(rs.getString("origem_nome"));
                v.setDestino(rs.getString("destino_nome"));

                String paradasStr = rs.getString("paradas");
                if (paradasStr != null && !paradasStr.trim().isEmpty()) {
                    v.setParadas(Arrays.asList(paradasStr.split(", ")));
                } else {
                    v.setParadas(new ArrayList<>());
                }

                v.setDistanciaKm(rs.getDouble("distancia_km"));
                v.setTempoMinutos(rs.getInt("tempo_minutos"));
                v.setDiaSemana(rs.getString("dia_semana"));
                v.setClima(rs.getString("clima"));
                v.setTransito(rs.getString("transito"));
                v.setIncidente(rs.getString("incidente"));
                v.setData(rs.getString("data_criacao"));

                lista.add(v);
            }
            return lista;
        } finally {
            ConnectionFactory.close(conn, stmt, rs);
        }
    }
}
