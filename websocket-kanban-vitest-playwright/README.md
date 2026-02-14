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
