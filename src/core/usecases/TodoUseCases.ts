import { ITodoRepository } from '../repositories/ITodoRepository';
import { CreateTodoInput, UpdateTodoInput, Todo } from '../entities/Todo';

export class TodoUseCases {
  constructor(private todoRepository: ITodoRepository) {}

  async getAllTodos(): Promise<Todo[]> {
    return this.todoRepository.findAll();
  }

  async getTodoById(id: string): Promise<Todo | null> {
    return this.todoRepository.findById(id);
  }

  async getActiveTodos(): Promise<Todo[]> {
    return this.todoRepository.findByCompleted(false);
  }

  async getCompletedTodos(): Promise<Todo[]> {
    return this.todoRepository.findByCompleted(true);
  }

  async getTodosByWeeklyTask(weeklyTaskId: string): Promise<Todo[]> {
    return this.todoRepository.findByWeeklyTaskId(weeklyTaskId);
  }

  async getTodosByCalendarEvent(calendarEventId: string): Promise<Todo[]> {
    return this.todoRepository.findByCalendarEventId(calendarEventId);
  }

  async createTodo(input: CreateTodoInput): Promise<Todo> {
    if (!input.text || input.text.trim() === '') {
      throw new Error('Todo text cannot be empty');
    }
    return this.todoRepository.create(input);
  }

  async updateTodo(id: string, input: UpdateTodoInput): Promise<Todo> {
    const existingTodo = await this.todoRepository.findById(id);
    if (!existingTodo) {
      throw new Error('Todo not found');
    }
    return this.todoRepository.update(id, input);
  }

  async toggleTodo(id: string): Promise<Todo> {
    const todo = await this.todoRepository.findById(id);
    if (!todo) {
      throw new Error('Todo not found');
    }
    return this.todoRepository.update(id, { completed: !todo.completed });
  }

  async deleteTodo(id: string): Promise<void> {
    const existingTodo = await this.todoRepository.findById(id);
    if (!existingTodo) {
      throw new Error('Todo not found');
    }
    return this.todoRepository.delete(id);
  }

  async deleteCompletedTodos(): Promise<void> {
    return this.todoRepository.deleteCompleted();
  }
}
