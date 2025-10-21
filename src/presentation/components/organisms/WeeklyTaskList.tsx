'use client';

import React from 'react';
import { WeeklyTask } from '@/core/entities/WeeklyTask';
import { WeeklyTaskCard } from '@/presentation/components/molecules/WeeklyTaskCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/atoms/card';

interface WeeklyTaskListProps {
  tasks: WeeklyTask[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export const WeeklyTaskList: React.FC<WeeklyTaskListProps> = ({
  tasks,
  onToggleTask,
  onDeleteTask,
}) => {
  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">未完了のタスク</h3>
        {activeTasks.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              未完了のタスクはありません
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {activeTasks.map((task) => (
              <WeeklyTaskCard
                key={task.id}
                task={task}
                onToggle={onToggleTask}
                onDelete={onDeleteTask}
              />
            ))}
          </div>
        )}
      </div>

      {completedTasks.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">完了済みのタスク</h3>
          <div className="space-y-3">
            {completedTasks.map((task) => (
              <WeeklyTaskCard
                key={task.id}
                task={task}
                onToggle={onToggleTask}
                onDelete={onDeleteTask}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
