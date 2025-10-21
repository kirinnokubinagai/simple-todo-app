import { NextRequest, NextResponse } from 'next/server';
import { InMemoryTodoRepository } from '@/infrastructure/repositories/InMemoryTodoRepository';
import { TodoUseCases } from '@/core/usecases/TodoUseCases';

const todoRepository = new InMemoryTodoRepository();
const todoUseCases = new TodoUseCases(todoRepository);

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const filter = searchParams.get('filter');

    let todos;
    if (filter === 'active') {
      todos = await todoUseCases.getActiveTodos();
    } else if (filter === 'completed') {
      todos = await todoUseCases.getCompletedTodos();
    } else {
      todos = await todoUseCases.getAllTodos();
    }

    return NextResponse.json(todos);
  } catch (error) {
    console.error('Error fetching todos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch todos' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const todo = await todoUseCases.createTodo(body);
    return NextResponse.json(todo, { status: 201 });
  } catch (error: any) {
    console.error('Error creating todo:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create todo' },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const clearCompleted = searchParams.get('clearCompleted');

    if (clearCompleted === 'true') {
      await todoUseCases.deleteCompletedTodos();
      return NextResponse.json({ message: 'Completed todos deleted' });
    }

    return NextResponse.json(
      { error: 'Invalid delete request' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error deleting todos:', error);
    return NextResponse.json(
      { error: 'Failed to delete todos' },
      { status: 500 }
    );
  }
}
