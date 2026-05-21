import { v4 as uuidv4 } from 'uuid';
import { Todo, CreateTodoDto, UpdateTodoDto } from './types';

class TodoStore {
  private todos: Map<string, Todo> = new Map();

  getAll(): Todo[] {
    return Array.from(this.todos.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getById(id: string): Todo | undefined {
    return this.todos.get(id);
  }

  create(dto: CreateTodoDto): Todo {
    if (!dto.title || dto.title.trim() === '') {
      throw new Error('Title is required');
    }

    const now = new Date().toISOString();
    const todo: Todo = {
      id: uuidv4(),
      title: dto.title.trim(),
      description: dto.description?.trim(),
      completed: false,
      priority: dto.priority ?? 'medium',
      createdAt: now,
      updatedAt: now,
    };

    this.todos.set(todo.id, todo);
    return todo;
  }

  update(id: string, dto: UpdateTodoDto): Todo | undefined {
    const existing = this.todos.get(id);
    if (!existing) return undefined;

    if (dto.title !== undefined && dto.title.trim() === '') {
      throw new Error('Title cannot be empty');
    }

    const updated: Todo = {
      ...existing,
      ...(dto.title !== undefined && { title: dto.title.trim() }),
      ...(dto.description !== undefined && { description: dto.description.trim() }),
      ...(dto.completed !== undefined && { completed: dto.completed }),
      ...(dto.priority !== undefined && { priority: dto.priority }),
      updatedAt: new Date().toISOString(),
    };

    this.todos.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.todos.delete(id);
  }

  deleteCompleted(): number {
    const completed = Array.from(this.todos.values()).filter((t) => t.completed);
    completed.forEach((t) => this.todos.delete(t.id));
    return completed.length;
  }
}

export const todoStore = new TodoStore();
