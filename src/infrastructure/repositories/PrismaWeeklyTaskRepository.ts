import { IWeeklyTaskRepository } from '@/core/repositories/IWeeklyTaskRepository';
import { WeeklyTask, CreateWeeklyTaskInput, UpdateWeeklyTaskInput } from '@/core/entities/WeeklyTask';
import { prisma } from '../database/prisma';

export class PrismaWeeklyTaskRepository implements IWeeklyTaskRepository {
  async findAll(): Promise<WeeklyTask[]> {
    const tasks = await prisma.weeklyTask.findMany({
      orderBy: { weekStart: 'desc' },
    });
    return tasks.map(this.mapToEntity);
  }

  async findById(id: string): Promise<WeeklyTask | null> {
    const task = await prisma.weeklyTask.findUnique({ where: { id } });
    return task ? this.mapToEntity(task) : null;
  }

  async findByWeek(weekStart: Date): Promise<WeeklyTask[]> {
    const tasks = await prisma.weeklyTask.findMany({
      where: { weekStart },
      orderBy: { createdAt: 'desc' },
    });
    return tasks.map(this.mapToEntity);
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<WeeklyTask[]> {
    const tasks = await prisma.weeklyTask.findMany({
      where: {
        OR: [
          {
            weekStart: {
              gte: startDate,
              lte: endDate,
            },
          },
          {
            weekEnd: {
              gte: startDate,
              lte: endDate,
            },
          },
        ],
      },
      orderBy: { weekStart: 'asc' },
    });
    return tasks.map(this.mapToEntity);
  }

  async create(input: CreateWeeklyTaskInput): Promise<WeeklyTask> {
    const task = await prisma.weeklyTask.create({
      data: {
        title: input.title,
        description: input.description,
        weekStart: input.weekStart,
        weekEnd: input.weekEnd,
        priority: input.priority ?? 'medium',
      },
    });
    return this.mapToEntity(task);
  }

  async update(id: string, input: UpdateWeeklyTaskInput): Promise<WeeklyTask> {
    const task = await prisma.weeklyTask.update({
      where: { id },
      data: input,
    });
    return this.mapToEntity(task);
  }

  async delete(id: string): Promise<void> {
    await prisma.weeklyTask.delete({ where: { id } });
  }

  private mapToEntity(task: any): WeeklyTask {
    return {
      id: task.id,
      title: task.title,
      description: task.description ?? undefined,
      weekStart: task.weekStart,
      weekEnd: task.weekEnd,
      completed: task.completed,
      priority: task.priority,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    };
  }
}
