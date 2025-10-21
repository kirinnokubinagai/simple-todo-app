'use client';

import React from 'react';
import { Checkbox } from '@/presentation/components/atoms/checkbox';
import { Button } from '@/presentation/components/atoms/button';
import { Trash2 } from 'lucide-react';
import { Todo } from '@/core/entities/Todo';
import { cn } from '@/lib/utils';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <div className="flex items-center gap-3 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
      />
      <span
        className={cn(
          "flex-1 text-sm",
          todo.completed && "line-through text-muted-foreground"
        )}
      >
        {todo.text}
      </span>
      {todo.priority !== 'medium' && (
        <span
          className={cn(
            "text-xs px-2 py-1 rounded-full",
            todo.priority === 'high' && "bg-red-100 text-red-800",
            todo.priority === 'low' && "bg-gray-100 text-gray-800"
          )}
        >
          {todo.priority === 'high' ? '高' : '低'}
        </span>
      )}
      {todo.dueDate && (
        <span className="text-xs text-muted-foreground">
          {new Date(todo.dueDate).toLocaleDateString('ja-JP')}
        </span>
      )}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(todo.id)}
        className="h-8 w-8 text-destructive hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};
