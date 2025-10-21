import { IWeeklyTaskRepository } from '../repositories/IWeeklyTaskRepository';
import { CreateWeeklyTaskInput, UpdateWeeklyTaskInput, WeeklyTask } from '../entities/WeeklyTask';

export class WeeklyTaskUseCases {
  constructor(private weeklyTaskRepository: IWeeklyTaskRepository) {}

  async getAllWeeklyTasks(): Promise<WeeklyTask[]> {
    return this.weeklyTaskRepository.findAll();
  }

  async getWeeklyTaskById(id: string): Promise<WeeklyTask | null> {
    return this.weeklyTaskRepository.findById(id);
  }

  async getWeeklyTasksByWeek(weekStart: Date): Promise<WeeklyTask[]> {
    return this.weeklyTaskRepository.findByWeek(weekStart);
  }

  async getWeeklyTasksByDateRange(startDate: Date, endDate: Date): Promise<WeeklyTask[]> {
    return this.weeklyTaskRepository.findByDateRange(startDate, endDate);
  }

  async createWeeklyTask(input: CreateWeeklyTaskInput): Promise<WeeklyTask> {
    if (!input.title || input.title.trim() === '') {
      throw new Error('Weekly task title cannot be empty');
    }
    if (input.weekStart >= input.weekEnd) {
      throw new Error('Week start must be before week end');
    }
    return this.weeklyTaskRepository.create(input);
  }

  async updateWeeklyTask(id: string, input: UpdateWeeklyTaskInput): Promise<WeeklyTask> {
    const existingTask = await this.weeklyTaskRepository.findById(id);
    if (!existingTask) {
      throw new Error('Weekly task not found');
    }
    return this.weeklyTaskRepository.update(id, input);
  }

  async toggleWeeklyTask(id: string): Promise<WeeklyTask> {
    const task = await this.weeklyTaskRepository.findById(id);
    if (!task) {
      throw new Error('Weekly task not found');
    }
    return this.weeklyTaskRepository.update(id, { completed: !task.completed });
  }

  async deleteWeeklyTask(id: string): Promise<void> {
    const existingTask = await this.weeklyTaskRepository.findById(id);
    if (!existingTask) {
      throw new Error('Weekly task not found');
    }
    return this.weeklyTaskRepository.delete(id);
  }
}
