# Registro Elettronico (Angular + Flask + Keycloak)

Applicazione full-stack con autenticazione Keycloak e autorizzazione basata su ruoli Realm:

- **docente**
  - inserisce voto (`studente`, `materia`, `voto`)
  - visualizza tutti i voti
- **studente**
  - visualizza solo i propri voti

## Struttura progetto

- `backend/` API Flask + wrapper DB (`PyMySQL`)
- `frontend/` SPA Angular con route protette e guard per ruolo

## 1) Setup Keycloak

1. Avvia Keycloak (es. `http://localhost:8080`).
2. Crea Realm: `registro-realm`.
3. Crea ruoli Realm:
   - `docente`
   - `studente`
4. Crea client:
   - `registro-frontend` (public)
   - `registro-api` (bearer-only/confidential, audience token backend)
5. Crea utenti:
   - utente docente con ruolo `docente`
   - utente studente con ruolo `studente`
6. Lo username dello studente deve coincidere con `student_name` salvato a DB per vedere i propri voti.

## 2) Setup Database (MySQL)

```bash
mysql -u root -p < backend/schema.sql
```

Variabili ambiente backend (default già impostati nel codice):

- `DB_HOST` (default `localhost`)
- `DB_PORT` (default `3306`)
- `DB_USER` (default `root`)
- `DB_PASSWORD` (default `root`)
- `DB_NAME` (default `registro_elettronico`)
- `KEYCLOAK_SERVER_URL` (default `http://localhost:8080`)
- `KEYCLOAK_REALM` (default `registro-realm`)
- `KEYCLOAK_AUDIENCE` (default `registro-api`)

## 3) Avvio backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Backend disponibile su `http://localhost:5000`.

## 4) Avvio frontend

```bash
cd frontend
npm install
npm start
```

Frontend disponibile su `http://localhost:4200`.

## Routing e sicurezza

- `/docente` protetta da `docenteGuard`
- `/studente` protetta da `studenteGuard`
- `/accesso-negato` pagina simpatica per redirect non autorizzati
- `/` usa `roleHomeGuard` e manda automaticamente:
  - docente -> `/docente`
  - studente -> `/studente`

## API

### `POST /votes` (solo docente)
Body JSON:

```json
{
  "student_name": "mario.rossi",
  "subject": "Matematica",
  "grade": 8
}
```

### `GET /votes`
- docente: tutti i voti
- studente: solo voti dove `student_name == preferred_username`
