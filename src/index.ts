import express, { Request, Response, NextFunction } from 'express';
import todoRouter from './routes';

const app = express();
const PORT = process.env.PORT ?? 3000;

// Middleware
app.use(express.json());

// Health check
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/todos', todoRouter);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Todo API running at http://localhost:${PORT}`);
  console.log(`📋 Endpoints:`);
  console.log(`   GET    /todos`);
  console.log(`   GET    /todos/:id`);
  console.log(`   POST   /todos`);
  console.log(`   PATCH  /todos/:id`);
  console.log(`   PATCH  /todos/:id/toggle`);
  console.log(`   DELETE /todos/:id`);
  console.log(`   DELETE /todos/completed/all`);
});

export default app;
