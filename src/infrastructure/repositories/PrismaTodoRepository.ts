import { ITodoRepository } from '@/core/repositories/ITodoRepository';
import { Todo, CreateTodoInput, UpdateTodoInput } from '@/core/entities/Todo';
import { prisma } from '../database/prisma';

export class PrismaTodoRepository implements ITodoRepository {
  async findAll(): Promise<Todo[]> {
    const todos = await prisma.todo.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return todos.map(this.mapToEntity);
  }

  async findById(id: string): Promise<Todo | null> {
    const todo = await prisma.todo.findUnique({ where: { id } });
    return todo ? this.mapToEntity(todo) : null;
  }

  async findByCompleted(completed: boolean): Promise<Todo[]> {
    const todos = await prisma.todo.findMany({
      where: { completed },
      orderBy: { createdAt: 'desc' },
    });
    return todos.map(this.mapToEntity);
  }

  async findByWeeklyTaskId(weeklyTaskId: string): Promise<Todo[]> {
    const todos = await prisma.todo.findMany({
      where: { weeklyTaskId },
      orderBy: { createdAt: 'desc' },
    });
    return todos.map(this.mapToEntity);
  }

  async findByCalendarEventId(calendarEventId: string): Promise<Todo[]> {
    const todos = await prisma.todo.findMany({
      where: { calendarEventId },
      orderBy: { createdAt: 'desc' },
    });
    return todos.map(this.mapToEntity);
  }

  async create(input: CreateTodoInput): Promise<Todo> {
    const todo = await prisma.todo.create({
      data: {
        text: input.text,
        priority: input.priority ?? 'medium',
        dueDate: input.dueDate,
        calendarEventId: input.calendarEventId,
        weeklyTaskId: input.weeklyTaskId,
      },
    });
    return this.mapToEntity(todo);
  }

  async update(id: string, input: UpdateTodoInput): Promise<Todo> {
    const todo = await prisma.todo.update({
      where: { id },
      data: input,
    });
    return this.mapToEntity(todo);
  }

  async delete(id: string): Promise<void> {
    await prisma.todo.delete({ where: { id } });
  }

  async deleteCompleted(): Promise<void> {
    await prisma.todo.deleteMany({ where: { completed: true } });
  }

  private mapToEntity(todo: any): Todo {
    return {
      id: todo.id,
      text: todo.text,
      completed: todo.completed,
      priority: todo.priority,
      dueDate: todo.dueDate,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt,
      calendarEventId: todo.calendarEventId ?? undefined,
      weeklyTaskId: todo.weeklyTaskId ?? undefined,
    };
  }
}
