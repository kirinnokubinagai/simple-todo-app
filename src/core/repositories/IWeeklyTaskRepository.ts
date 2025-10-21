import { WeeklyTask, CreateWeeklyTaskInput, UpdateWeeklyTaskInput } from '../entities/WeeklyTask';

export interface IWeeklyTaskRepository {
  findAll(): Promise<WeeklyTask[]>;
  findById(id: string): Promise<WeeklyTask | null>;
  findByWeek(weekStart: Date): Promise<WeeklyTask[]>;
  findByDateRange(startDate: Date, endDate: Date): Promise<WeeklyTask[]>;
  create(input: CreateWeeklyTaskInput): Promise<WeeklyTask>;
  update(id: string, input: UpdateWeeklyTaskInput): Promise<WeeklyTask>;
  delete(id: string): Promise<void>;
}
