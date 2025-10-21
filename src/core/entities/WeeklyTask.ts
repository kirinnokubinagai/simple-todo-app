export type WeeklyTaskPriority = 'low' | 'medium' | 'high';

export interface WeeklyTask {
  id: string;
  title: string;
  description?: string;
  weekStart: Date;
  weekEnd: Date;
  completed: boolean;
  priority: WeeklyTaskPriority;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateWeeklyTaskInput {
  title: string;
  description?: string;
  weekStart: Date;
  weekEnd: Date;
  priority?: WeeklyTaskPriority;
}

export interface UpdateWeeklyTaskInput {
  title?: string;
  description?: string;
  weekStart?: Date;
  weekEnd?: Date;
  completed?: boolean;
  priority?: WeeklyTaskPriority;
}
