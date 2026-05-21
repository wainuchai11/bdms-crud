import { Router, Request, Response } from 'express';
import { todoStore } from './store';
import { CreateTodoDto, UpdateTodoDto, Priority } from './types';

const router = Router();

const VALID_PRIORITIES: Priority[] = ['low', 'medium', 'high'];

const getId = (req: Request): string => String(req.params['id'] ?? '');

// GET /todos — list all (with optional ?completed= and ?priority= filters)
router.get('/', (req: Request, res: Response) => {
  let todos = todoStore.getAll();

  if (req.query['completed'] !== undefined) {
    const completed = req.query['completed'] === 'true';
    todos = todos.filter((t) => t.completed === completed);
  }

  if (req.query['priority'] !== undefined) {
    const priority = String(req.query['priority']);
    if (!VALID_PRIORITIES.includes(priority as Priority)) {
      res.status(400).json({ error: `priority must be one of: ${VALID_PRIORITIES.join(', ')}` });
      return;
    }
    todos = todos.filter((t) => t.priority === (priority as Priority));
  }

  res.json({ data: todos, count: todos.length });
});

// GET /todos/:id — get single todo
router.get('/:id', (req: Request, res: Response) => {
  const todo = todoStore.getById(getId(req));
  if (!todo) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  res.json({ data: todo });
});

// POST /todos — create todo
router.post('/', (req: Request, res: Response) => {
  const dto: CreateTodoDto = req.body as CreateTodoDto;

  if (dto.priority && !VALID_PRIORITIES.includes(dto.priority as Priority)) {
    res.status(400).json({ error: `priority must be one of: ${VALID_PRIORITIES.join(', ')}` });
    return;
  }

  try {
    const todo = todoStore.create(dto);
    res.status(201).json({ data: todo });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// PATCH /todos/:id — partial update
router.patch('/:id', (req: Request, res: Response) => {
  const dto: UpdateTodoDto = req.body as UpdateTodoDto;

  if (dto.priority && !VALID_PRIORITIES.includes(dto.priority as Priority)) {
    res.status(400).json({ error: `priority must be one of: ${VALID_PRIORITIES.join(', ')}` });
    return;
  }

  try {
    const todo = todoStore.update(getId(req), dto);
    if (!todo) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }
    res.json({ data: todo });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// PATCH /todos/:id/toggle — toggle completed
router.patch('/:id/toggle', (req: Request, res: Response) => {
  const existing = todoStore.getById(getId(req));
  if (!existing) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  const todo = todoStore.update(getId(req), { completed: !existing.completed });
  res.json({ data: todo });
});

// DELETE /todos/:id — delete single todo
router.delete('/:id', (req: Request, res: Response) => {
  const deleted = todoStore.delete(getId(req));
  if (!deleted) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  res.status(204).send();
});

// DELETE /todos/completed/all — delete all completed todos
router.delete('/completed/all', (req: Request, res: Response) => {
  const count = todoStore.deleteCompleted();
  res.json({ message: `Deleted ${count} completed todo(s)`, count });
});

export default router;
