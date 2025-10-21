import { Todo, CreateTodoInput, UpdateTodoInput } from '../entities/Todo';

export interface ITodoRepository {
  findAll(): Promise<Todo[]>;
  findById(id: string): Promise<Todo | null>;
  findByCompleted(completed: boolean): Promise<Todo[]>;
  findByWeeklyTaskId(weeklyTaskId: string): Promise<Todo[]>;
  findByCalendarEventId(calendarEventId: string): Promise<Todo[]>;
  create(input: CreateTodoInput): Promise<Todo>;
  update(id: string, input: UpdateTodoInput): Promise<Todo>;
  delete(id: string): Promise<void>;
  deleteCompleted(): Promise<void>;
}
