package com.rotas.util;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class ConnectionFactory {

    private static String resolverCaminhoBanco() {
        Path pathNaRaiz = Paths.get("backend", "database", "rotas.db");
        if (Files.exists(pathNaRaiz) || Files.exists(Paths.get("backend", "database"))) {
            return pathNaRaiz.toAbsolutePath().toString();
        }
        return Paths.get("database", "rotas.db").toAbsolutePath().toString();
    }

    private static String getUrl() {
        return "jdbc:sqlite:" + resolverCaminhoBanco();
    }

    static {
        inicializarBanco();
    }

    public static Connection getConnection() throws SQLException {
        try {
            Class.forName("org.sqlite.JDBC");
            Connection conn = DriverManager.getConnection(getUrl());
            try (Statement stmt = conn.createStatement()) {
                stmt.execute("PRAGMA foreign_keys = ON;");
            }
            return conn;
        } catch (ClassNotFoundException e) {
            throw new SQLException("Driver JDBC do SQLite não encontrado no classpath.", e);
        }
    }

    public static synchronized void inicializarBanco() {
        try {
            String dbPathStr = resolverCaminhoBanco();
            Path dbPath = Paths.get(dbPathStr);
            if (dbPath.getParent() != null && !Files.exists(dbPath.getParent())) {
                Files.createDirectories(dbPath.getParent());
            }

            String sqlScript = "";
            Path schemaNaRaiz = Paths.get("backend", "database", "schema.sql");
            Path schemaLocal = Paths.get("database", "schema.sql");

            if (Files.exists(schemaNaRaiz)) {
                sqlScript = Files.readString(schemaNaRaiz);
            } else if (Files.exists(schemaLocal)) {
                sqlScript = Files.readString(schemaLocal);
            } else {
                InputStream is = ConnectionFactory.class.getResourceAsStream("/schema.sql");
                if (is != null) {
                    try (BufferedReader reader = new BufferedReader(new InputStreamReader(is))) {
                        StringBuilder sb = new StringBuilder();
                        String line;
                        while ((line = reader.readLine()) != null) {
                            sb.append(line).append("\n");
                        }
                        sqlScript = sb.toString();
                    }
                }
            }

            if (!sqlScript.trim().isEmpty()) {
                try (Connection conn = getConnection();
                     Statement stmt = conn.createStatement()) {
                    for (String comando : sqlScript.split(";")) {
                        String sql = comando.trim();
                        if (!sql.isEmpty() && !sql.startsWith("--")) {
                            stmt.execute(sql);
                        }
                    }

                    try {
                        stmt.execute("ALTER TABLE pontos ADD COLUMN endereco TEXT;");
                    } catch (SQLException ignored) {
                    }
                }
            }
        } catch (Exception e) {
            System.err.println("Erro na inicialização do banco: " + e.getMessage());
        }
    }

    public static void close(Connection conn, Statement stmt, ResultSet rs) {
        if (rs != null) {
            try { rs.close(); } catch (SQLException ignored) {}
        }
        if (stmt != null) {
            try { stmt.close(); } catch (SQLException ignored) {}
        }
        if (conn != null) {
            try { conn.close(); } catch (SQLException ignored) {}
        }
    }

    public static void close(Connection conn, Statement stmt) {
        close(conn, stmt, null);
    }
}
