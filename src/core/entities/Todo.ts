export type TodoPriority = 'low' | 'medium' | 'high';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: TodoPriority;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  calendarEventId?: string;
  weeklyTaskId?: string;
}

export interface CreateTodoInput {
  text: string;
  priority?: TodoPriority;
  dueDate?: Date;
  calendarEventId?: string;
  weeklyTaskId?: string;
}

export interface UpdateTodoInput {
  text?: string;
  completed?: boolean;
  priority?: TodoPriority;
  dueDate?: Date;
  calendarEventId?: string;
  weeklyTaskId?: string;
}
