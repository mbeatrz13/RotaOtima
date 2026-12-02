# RotaÓtima — Sistema de Roteirização Inteligente

Trabalho da Unidade 3 (**Programação Orientada a Objetos**) — UERN.

**Aluna:** Maria Beatriz Lima de Paula  
---

## 🎥 Vídeo de Demonstração

> 🔗 **Link do vídeo no YouTube:** `https://www.youtube.com/watch?v=5-XcoWem4Hs`

---

## 📌 Sobre o Projeto (O que foi implementado)

O **RotaÓtima** é uma aplicação web *full-stack* para planejamento de trajetos otimizados com múltiplas paradas utilizando o **Algoritmo de Dijkstra**. O sistema foi desenvolvido com arquitetura desacoplada entre front-end e back-end, seguindo integralmente os requisitos da disciplina:

- **Algoritmo de Dijkstra em POO Pura (`Grafo`, `DijkstraService`, `RotaService`):**
  - Modelagem de grafo ponderado por lista de adjacências (`Map<Integer, List<Aresta>>`).
  - Busca do caminho mínimo com fila de prioridade (`PriorityQueue`), com complexidade $O((V + E)\log V)$.
  - Suporte a **paradas intermediárias** encadeadas ($\text{Origem} \rightarrow \text{Parada}_1 \rightarrow \dots \rightarrow \text{Destino}$).
- **Acesso ao Banco de Dados em Java Puro via JDBC (`sqlite-jdbc`) — Sem `@Entity`:**
  - Não utiliza JPA, Hibernate nem mapeamento `@Entity`.
  - Conexão gerenciada manualmente em `ConnectionFactory.java` (`DriverManager.getConnection()`), executando `schema.sql` na inicialização.
  - Todas as instruções SQL (`INSERT`, `SELECT`, `UPDATE`, `DELETE`) são escritas manualmente com `PreparedStatement` e `ResultSet` nas classes DAO.
- **Spring Boot apenas como API REST:**
  - Utilizado exclusivamente para expor endpoints HTTP (`@RestController` em `PontoController`, `RotaController`, `ConsultaController` e `UsuarioController`) na porta `8085`, com CORS configurado em `CorsConfig.java`.
- **CRUD Completo de Pontos de Interesse (`PontoDAO.java` + tela `Pontos`):**
  - Cadastro, listagem, edição e exclusão de pontos de interesse na tabela `pontos` do SQLite (`rotas.db`).
  - O usuário informa apenas **nome**, **categoria** e **endereço**; o front-end obtém latitude e longitude automaticamente via API **Nominatim (OpenStreetMap)**.
- **Formulário de Consultas ao Banco de Dados (`ConsultaDAO.java` + tela `Análises`):**
  - Permite salvar rotas no histórico do usuário (`viagens_historico`) e executar consultas SQL dinâmicas com filtros por **dia da semana** e ordenação (**mais rápidas** por `tempo_minutos ASC` ou **mais longas** por `distancia_km DESC`).
- **Interface Gráfica em React + Mapa Real (Leaflet & OSRM):**
  - Front-end em React, TypeScript e Tailwind CSS comunicando-se com a API Java via `fetch()` (`frontend/src/services/api.ts`).
  - Integração com **OpenStreetMap / OSRM** (`frontend/src/services/osrm.ts`) para traçar o caminho real pelas ruas e pontes (evitando linhas retas sobre água) e diferenciar o tempo de deslocamento entre **Carro** e **Pedestre** ($4,8\text{ km/h}$).

---

## 🛠️ Tecnologias Utilizadas

- **Back-end:** Java 17+, Spring Boot Web 3.2.5, Driver JDBC SQLite (`sqlite-jdbc` 3.45.3.0), SQLite (`rotas.db`)
- **Front-end:** React, TypeScript, Vite, Tailwind CSS, Lucide Icons, Leaflet
- **APIs Geográficas:** OpenStreetMap, Nominatim (geocodificação) e OSRM (malha viária)

---

## 📁 Estrutura do Repositório

```text
POO/
├── backend/
│   ├── pom.xml
│   ├── database/
│   │   ├── schema.sql
│   │   └── rotas.db
│   └── src/main/
│       ├── java/com/rotas/
│       │   ├── Application.java
│       │   ├── config/CorsConfig.java
│       │   ├── controller/       # PontoController, RotaController, ConsultaController, UsuarioController
│       │   ├── dao/              # PontoDAO, TrechoDAO, UsuarioDAO, ConsultaDAO (JDBC puro)
│       │   ├── model/            # Ponto, Trecho, Usuario, ViagemHistorico, RotaResultado
│       │   ├── service/          # Grafo, DijkstraService, RotaService, CalculadoraCusto
│       │   └── util/ConnectionFactory.java
│       └── resources/application.properties
└── frontend/
    ├── package.json
    └── src/
        ├── App.tsx
        ├── components/           # Header, Sidebar, MapView
        ├── pages/                # Login, RoutePlanner, Pontos, Analises
        ├── services/             # api.ts, osrm.ts
        └── types/index.ts
```

---

## 🚀 Instruções para Instalação e Execução

### Pré-requisitos
- **Java 17** ou superior (JDK)
- **Maven** (ou extensão Java/Spring Boot no VS Code / IntelliJ / Eclipse)
- **Node.js 18+** e **npm**

### 1. Clonar o repositório
```bash
git clone <URL_DO_REPOSITORIO_GITHUB>
cd POO
```

### 2. Executar o Back-end (Java + JDBC + SQLite)
Entre na pasta `backend` e inicie a aplicação Spring Boot:
```bash
cd backend
mvn spring-boot:run
```
> Alternativamente, abra `backend/src/main/java/com/rotas/Application.java` no VS Code ou IntelliJ e execute o método `main()`.

O servidor ficará disponível em **`http://localhost:8085`** e inicializará automaticamente as tabelas no banco `backend/database/rotas.db` a partir do `schema.sql`.

### 3. Executar o Front-end (React + Vite)
Em outro terminal, entre na pasta `frontend`, instale as dependências e inicie o servidor de desenvolvimento:
```bash
cd frontend
npm install
npm run dev
```

Acesse a aplicação no navegador pelo endereço exibido no terminal (por padrão, **`http://localhost:5173`**).
