CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pontos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    categoria TEXT NOT NULL,
    endereco TEXT,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS trechos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    origem_id INTEGER NOT NULL,
    destino_id INTEGER NOT NULL,
    distancia_km REAL NOT NULL,
    tempo_minutos INTEGER NOT NULL,
    FOREIGN KEY (origem_id) REFERENCES pontos (id) ON DELETE CASCADE,
    FOREIGN KEY (destino_id) REFERENCES pontos (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS viagens_historico (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    origem_nome TEXT NOT NULL,
    destino_nome TEXT NOT NULL,
    paradas TEXT,
    distancia_km REAL NOT NULL,
    tempo_minutos INTEGER NOT NULL,
    dia_semana TEXT NOT NULL,
    clima TEXT NOT NULL,
    transito TEXT NOT NULL,
    incidente TEXT NOT NULL,
    data_criacao TEXT NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE CASCADE
);
