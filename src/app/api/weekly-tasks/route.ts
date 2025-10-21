import { NextRequest, NextResponse } from 'next/server';
import { InMemoryWeeklyTaskRepository } from '@/infrastructure/repositories/InMemoryWeeklyTaskRepository';
import { WeeklyTaskUseCases } from '@/core/usecases/WeeklyTaskUseCases';

const taskRepository = new InMemoryWeeklyTaskRepository();
const taskUseCases = new WeeklyTaskUseCases(taskRepository);

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const weekStart = searchParams.get('weekStart');

    let tasks;
    if (weekStart) {
      tasks = await taskUseCases.getWeeklyTasksByWeek(new Date(weekStart));
    } else {
      tasks = await taskUseCases.getAllWeeklyTasks();
    }

    return NextResponse.json(tasks);
  } catch (error) {
    console.error('Error fetching weekly tasks:', error);
    return NextResponse.json(
      { error: 'Failed to fetch weekly tasks' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const task = await taskUseCases.createWeeklyTask({
      ...body,
      weekStart: new Date(body.weekStart),
      weekEnd: new Date(body.weekEnd),
    });
    return NextResponse.json(task, { status: 201 });
  } catch (error: any) {
    console.error('Error creating weekly task:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create weekly task' },
      { status: 400 }
    );
  }
}
