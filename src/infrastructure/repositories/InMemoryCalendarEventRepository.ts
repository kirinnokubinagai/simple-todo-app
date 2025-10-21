import { ICalendarEventRepository } from '@/core/repositories/ICalendarEventRepository';
import { CalendarEvent, CreateCalendarEventInput, UpdateCalendarEventInput } from '@/core/entities/CalendarEvent';

export class InMemoryCalendarEventRepository implements ICalendarEventRepository {
  private events: CalendarEvent[] = [];

  async findAll(): Promise<CalendarEvent[]> {
    return [...this.events].sort((a, b) =>
      new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );
  }

  async findById(id: string): Promise<CalendarEvent | null> {
    return this.events.find(e => e.id === id) || null;
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<CalendarEvent[]> {
    return this.events.filter(event => {
      const eventStart = new Date(event.startDate);
      const eventEnd = new Date(event.endDate);
      return (
        (eventStart >= startDate && eventStart <= endDate) ||
        (eventEnd >= startDate && eventEnd <= endDate) ||
        (eventStart <= startDate && eventEnd >= endDate)
      );
    });
  }

  async findByExternalId(externalId: string): Promise<CalendarEvent | null> {
    return this.events.find(e => e.externalId === externalId) || null;
  }

  async create(input: CreateCalendarEventInput): Promise<CalendarEvent> {
    const event: CalendarEvent = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      title: input.title,
      description: input.description,
      startDate: input.startDate,
      endDate: input.endDate,
      allDay: input.allDay || false,
      color: input.color || '#3b82f6',
      createdAt: new Date(),
      updatedAt: new Date(),
      externalId: input.externalId,
      syncSource: input.syncSource,
    };
    this.events.push(event);
    return event;
  }

  async update(id: string, input: UpdateCalendarEventInput): Promise<CalendarEvent> {
    const index = this.events.findIndex(e => e.id === id);
    if (index === -1) throw new Error('Event not found');

    this.events[index] = {
      ...this.events[index],
      ...input,
      updatedAt: new Date(),
    };
    return this.events[index];
  }

  async delete(id: string): Promise<void> {
    this.events = this.events.filter(e => e.id !== id);
  }
}
