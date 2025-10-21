import { ITodoRepository } from '@/core/repositories/ITodoRepository';
import { Todo, CreateTodoInput, UpdateTodoInput } from '@/core/entities/Todo';

export class InMemoryTodoRepository implements ITodoRepository {
  private todos: Todo[] = [];

  async findAll(): Promise<Todo[]> {
    return [...this.todos].sort((a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async findById(id: string): Promise<Todo | null> {
    return this.todos.find(t => t.id === id) || null;
  }

  async findByCompleted(completed: boolean): Promise<Todo[]> {
    return this.todos.filter(t => t.completed === completed);
  }

  async findByWeeklyTaskId(weeklyTaskId: string): Promise<Todo[]> {
    return this.todos.filter(t => t.weeklyTaskId === weeklyTaskId);
  }

  async findByCalendarEventId(calendarEventId: string): Promise<Todo[]> {
    return this.todos.filter(t => t.calendarEventId === calendarEventId);
  }

  async create(input: CreateTodoInput): Promise<Todo> {
    const todo: Todo = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      text: input.text,
      completed: false,
      priority: input.priority || 'medium',
      dueDate: input.dueDate,
      createdAt: new Date(),
      updatedAt: new Date(),
      calendarEventId: input.calendarEventId,
      weeklyTaskId: input.weeklyTaskId,
    };
    this.todos.push(todo);
    return todo;
  }

  async update(id: string, input: UpdateTodoInput): Promise<Todo> {
    const index = this.todos.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Todo not found');

    this.todos[index] = {
      ...this.todos[index],
      ...input,
      updatedAt: new Date(),
    };
    return this.todos[index];
  }

  async delete(id: string): Promise<void> {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  async deleteCompleted(): Promise<void> {
    this.todos = this.todos.filter(t => !t.completed);
  }
}
