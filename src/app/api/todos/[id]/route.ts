import { NextRequest, NextResponse } from 'next/server';
import { InMemoryTodoRepository } from '@/infrastructure/repositories/InMemoryTodoRepository';
import { TodoUseCases } from '@/core/usecases/TodoUseCases';

const todoRepository = new InMemoryTodoRepository();
const todoUseCases = new TodoUseCases(todoRepository);

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const todo = await todoUseCases.getTodoById(params.id);
    if (!todo) {
      return NextResponse.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(todo);
  } catch (error) {
    console.error('Error fetching todo:', error);
    return NextResponse.json(
      { error: 'Failed to fetch todo' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const todo = await todoUseCases.updateTodo(params.id, body);
    return NextResponse.json(todo);
  } catch (error: any) {
    console.error('Error updating todo:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update todo' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await todoUseCases.deleteTodo(params.id);
    return NextResponse.json({ message: 'Todo deleted' });
  } catch (error: any) {
    console.error('Error deleting todo:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to delete todo' },
      { status: 400 }
    );
  }
}
