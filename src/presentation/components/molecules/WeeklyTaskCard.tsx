'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/atoms/card';
import { Checkbox } from '@/presentation/components/atoms/checkbox';
import { Button } from '@/presentation/components/atoms/button';
import { Trash2 } from 'lucide-react';
import { WeeklyTask } from '@/core/entities/WeeklyTask';
import { cn } from '@/lib/utils';

interface WeeklyTaskCardProps {
  task: WeeklyTask;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const WeeklyTaskCard: React.FC<WeeklyTaskCardProps> = ({
  task,
  onToggle,
  onDelete,
}) => {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <Checkbox
              checked={task.completed}
              onCheckedChange={() => onToggle(task.id)}
              className="mt-1"
            />
            <div className="flex-1">
              <CardTitle
                className={cn(
                  "text-lg",
                  task.completed && "line-through text-muted-foreground"
                )}
              >
                {task.title}
              </CardTitle>
              {task.description && (
                <p className="text-sm text-muted-foreground mt-1">
                  {task.description}
                </p>
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task.id)}
            className="h-8 w-8 text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>
            {new Date(task.weekStart).toLocaleDateString('ja-JP')} -{' '}
            {new Date(task.weekEnd).toLocaleDateString('ja-JP')}
          </span>
          {task.priority !== 'medium' && (
            <span
              className={cn(
                "px-2 py-1 rounded-full",
                task.priority === 'high' && "bg-red-100 text-red-800",
                task.priority === 'low' && "bg-gray-100 text-gray-800"
              )}
            >
              {task.priority === 'high' ? '高' : '低'}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
