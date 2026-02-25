# One Piece — Bounty Generator

Aplicación web para crear carteles de búsqueda al estilo One Piece, con quiz de recompensa y ranking. Frontend (Preact + Vite) y backend (Dart Shelf + CouchDB).

**Clonar:** `git clone https://github.com/TU_USUARIO/one-piece.git` (reemplaza TU_USUARIO por tu usuario de GitHub).

---

## Frontend

**Requisitos:** Node.js 18+, npm

```bash
npm install
npm run dev
```

Se sirve en `http://localhost:5173` (o el puerto que indique Vite).

Para que use otro origen del backend, crea un `.env` en la raíz del proyecto:

```bash
VITE_API_URL=http://localhost:8080
```

---

## Backend

**Requisitos:** Dart 3+, CouchDB en ejecución

Variables de entorno (opcionales):

- `COUCHDB_URL` — por defecto `http://localhost:5984`
- `COUCHDB_USER` — usuario CouchDB (si tiene autenticación)
- `COUCHDB_PASSWORD` — contraseña CouchDB
- `PORT` — por defecto `8080`

```bash
cd backend
dart pub get
dart run bin/server.dart
```

La API queda en `http://localhost:8080` (o el `PORT` configurado).
