## WebSocket Kanban (Vitest + Playwright)

Realtime Kanban board to assess:

- React UI architecture
- Socket.IO WebSocket updates
- Unit/integration tests with Vitest + React Testing Library
- E2E tests with Playwright

### Project Structure

- backend: Express + Socket.IO server
- frontend: Vite + React client
- tests: Unit, integration, and e2e suites

### Getting Started

1. Install backend dependencies:

```bash
cd backend
npm install
npm run start
```

2. Install frontend dependencies:

```bash
cd ../frontend
npm install
npm run dev
```

App runs at http://localhost:5173 and connects to the WebSocket server on http://localhost:5000.

### Testing

```bash
cd frontend
npm run test
npm run test:e2e
```

### WebSocket Events

- task:create
- task:update
- task:move
- task:delete
- sync:tasks

### Deploying to Vercel

This repo is a frontend (Vite) + backend (Socket.IO) split. Vercel should host the frontend only.

1. In Vercel, set the Project Root to `websocket-kanban-vitest-playwright/frontend`.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Add env var `VITE_SOCKET_URL` pointing to your deployed backend URL (for example, https://your-backend.example.com).

Note: Vercel does not run long-lived WebSocket servers, so the backend must be deployed elsewhere.
