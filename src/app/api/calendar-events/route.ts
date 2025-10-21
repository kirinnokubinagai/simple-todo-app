import { NextRequest, NextResponse } from 'next/server';
import { InMemoryCalendarEventRepository } from '@/infrastructure/repositories/InMemoryCalendarEventRepository';
import { CalendarEventUseCases } from '@/core/usecases/CalendarEventUseCases';

const eventRepository = new InMemoryCalendarEventRepository();
const eventUseCases = new CalendarEventUseCases(eventRepository);

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    let events;
    if (startDate && endDate) {
      events = await eventUseCases.getEventsByDateRange(
        new Date(startDate),
        new Date(endDate)
      );
    } else {
      events = await eventUseCases.getAllEvents();
    }

    return NextResponse.json(events);
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const event = await eventUseCases.createEvent({
      ...body,
      startDate: new Date(body.startDate),
      endDate: new Date(body.endDate),
    });
    return NextResponse.json(event, { status: 201 });
  } catch (error: any) {
    console.error('Error creating event:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create event' },
      { status: 400 }
    );
  }
}
