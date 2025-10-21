'use client';

import React, { useState } from 'react';
import { Todo } from '@/core/entities/Todo';
import { TodoItem } from '@/presentation/components/molecules/TodoItem';
import { TodoForm } from '@/presentation/components/molecules/TodoForm';
import { FilterButtons } from '@/presentation/components/molecules/FilterButtons';
import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/atoms/card';
import { Button } from '@/presentation/components/atoms/button';

type FilterType = 'all' | 'active' | 'completed';

interface TodoListProps {
  todos: Todo[];
  onAddTodo: (text: string) => void;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onClearCompleted: () => void;
}

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
  onClearCompleted,
}) => {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodosCount = todos.filter((t) => !t.completed).length;
  const completedTodosCount = todos.filter((t) => t.completed).length;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Todoリスト</CardTitle>
        <TodoForm onSubmit={onAddTodo} />
      </CardHeader>
      <CardContent className="space-y-4">
        <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

        <div className="space-y-2">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              {filter === 'active' && todos.some(t => t.completed)
                ? '未完了のタスクはありません'
                : filter === 'completed' && todos.some(t => !t.completed)
                ? '完了済みのタスクはありません'
                : 'タスクがありません。新しいタスクを追加しましょう！'}
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggleTodo}
                onDelete={onDeleteTodo}
              />
            ))
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <span className="text-sm text-muted-foreground">
            {activeTodosCount} 未完了 / {todos.length} 全体
          </span>
          {completedTodosCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={onClearCompleted}
            >
              完了済みを削除
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
