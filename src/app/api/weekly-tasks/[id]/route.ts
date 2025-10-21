import { NextRequest, NextResponse } from 'next/server';
import { InMemoryWeeklyTaskRepository } from '@/infrastructure/repositories/InMemoryWeeklyTaskRepository';
import { WeeklyTaskUseCases } from '@/core/usecases/WeeklyTaskUseCases';

const taskRepository = new InMemoryWeeklyTaskRepository();
const taskUseCases = new WeeklyTaskUseCases(taskRepository);

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const task = await taskUseCases.updateWeeklyTask(params.id, body);
    return NextResponse.json(task);
  } catch (error: any) {
    console.error('Error updating weekly task:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update weekly task' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await taskUseCases.deleteWeeklyTask(params.id);
    return NextResponse.json({ message: 'Weekly task deleted' });
  } catch (error: any) {
    console.error('Error deleting weekly task:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to delete weekly task' },
      { status: 400 }
    );
  }
}
