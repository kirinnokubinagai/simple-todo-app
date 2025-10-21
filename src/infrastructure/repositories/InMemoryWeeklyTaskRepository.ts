import { IWeeklyTaskRepository } from '@/core/repositories/IWeeklyTaskRepository';
import { WeeklyTask, CreateWeeklyTaskInput, UpdateWeeklyTaskInput } from '@/core/entities/WeeklyTask';

export class InMemoryWeeklyTaskRepository implements IWeeklyTaskRepository {
  private tasks: WeeklyTask[] = [];

  async findAll(): Promise<WeeklyTask[]> {
    return [...this.tasks].sort((a, b) =>
      new Date(b.weekStart).getTime() - new Date(a.weekStart).getTime()
    );
  }

  async findById(id: string): Promise<WeeklyTask | null> {
    return this.tasks.find(t => t.id === id) || null;
  }

  async findByWeek(weekStart: Date): Promise<WeeklyTask[]> {
    return this.tasks.filter(t => t.weekStart.getTime() === weekStart.getTime());
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<WeeklyTask[]> {
    return this.tasks.filter(task => {
      const taskStart = new Date(task.weekStart);
      const taskEnd = new Date(task.weekEnd);
      return (
        (taskStart >= startDate && taskStart <= endDate) ||
        (taskEnd >= startDate && taskEnd <= endDate)
      );
    });
  }

  async create(input: CreateWeeklyTaskInput): Promise<WeeklyTask> {
    const task: WeeklyTask = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      title: input.title,
      description: input.description,
      weekStart: input.weekStart,
      weekEnd: input.weekEnd,
      completed: false,
      priority: input.priority || 'medium',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.tasks.push(task);
    return task;
  }

  async update(id: string, input: UpdateWeeklyTaskInput): Promise<WeeklyTask> {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Weekly task not found');

    this.tasks[index] = {
      ...this.tasks[index],
      ...input,
      updatedAt: new Date(),
    };
    return this.tasks[index];
  }

  async delete(id: string): Promise<void> {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}
