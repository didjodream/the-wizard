# Life Assistant — MVP SaaS

Life Assistant est un assistant personnel intelligent qui connecte Gmail + Google Calendar pour aider l'utilisateur à décider **quoi faire maintenant**.

## Fonctionnalités MVP

- Authentification Google OAuth 2.0
- Récupération des 20 derniers emails (non lus/importants)
- Analyse d'emails (besoin de réponse, deadline, invitation, suivi, urgence)
- Vue agenda (jour + semaine)
- Life Engine: priorités + suggestions automatiques
- Dashboard intelligent (pas un simple dashboard)
- Assistant chat simple (réponses simulées)

## Stack

- **Frontend:** React + Tailwind + Vite
- **Backend:** Node.js + Express
- **DB:** SQLite
- **APIs:** Gmail API + Google Calendar API

## Structure

```bash
/server
  index.js
  /routes
  /controllers
  /services
  /auth
  /db
/client
  /src
    /pages
    /components
    /hooks
    /services
```

## Pré-requis

- Node.js 18+
- Compte Google Cloud
- APIs activées:
  - Gmail API
  - Google Calendar API

## Configuration Google OAuth

1. Ouvre Google Cloud Console.
2. Crée un projet (ou utilise un existant).
3. Active Gmail API + Google Calendar API.
4. Configure l'écran OAuth consent.
5. Crée un identifiant **OAuth Client ID** (Web application).
6. Ajoute l'URI de redirection:
   - `http://localhost:4000/auth/google/callback`

## Variables d'environnement

### Backend `/server/.env`

Copie `server/.env.example` vers `server/.env`.

```env
PORT=4000
CLIENT_URL=http://localhost:5173
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:4000/auth/google/callback
JWT_SECRET=super_secret_change_me
DATABASE_URL=./db/life-assistant.sqlite
```

### Frontend `/client/.env`

Copie `client/.env.example` vers `client/.env`.

```env
VITE_API_URL=http://localhost:4000
```

## Installation

Depuis la racine:

```bash
npm run install:all
```

## Lancer le MVP

Terminal 1:

```bash
npm run dev:server
```

Terminal 2:

```bash
npm run dev:client
```

Frontend:
- http://localhost:5173

Backend:
- http://localhost:4000

## Flux utilisateur final

1. L'utilisateur clique sur **Continuer avec Google**.
2. OAuth connecte Gmail + Calendar.
3. Le dashboard affiche:
   - événements du jour
   - emails à traiter
   - priorités
   - suggestions
   - assistant chat
4. L'utilisateur voit rapidement ce qui est important à faire.

## Endpoints backend principaux

- `GET /health`
- `GET /auth/google`
- `GET /auth/google/callback`
- `GET /dashboard` (Bearer token)
- `POST /dashboard/assistant` (Bearer token)

## Notes MVP

- L’assistant chat est simulé (pas d’OpenAI requis pour ce MVP).
- Les règles d’analyse email sont heuristiques et simples pour accélérer le time-to-market.
