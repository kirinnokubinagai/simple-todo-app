import { ICalendarEventRepository } from '@/core/repositories/ICalendarEventRepository';
import { CalendarEvent, CreateCalendarEventInput, UpdateCalendarEventInput } from '@/core/entities/CalendarEvent';
import { prisma } from '../database/prisma';

export class PrismaCalendarEventRepository implements ICalendarEventRepository {
  async findAll(): Promise<CalendarEvent[]> {
    const events = await prisma.calendarEvent.findMany({
      orderBy: { startDate: 'asc' },
    });
    return events.map(this.mapToEntity);
  }

  async findById(id: string): Promise<CalendarEvent | null> {
    const event = await prisma.calendarEvent.findUnique({ where: { id } });
    return event ? this.mapToEntity(event) : null;
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<CalendarEvent[]> {
    const events = await prisma.calendarEvent.findMany({
      where: {
        OR: [
          {
            startDate: {
              gte: startDate,
              lte: endDate,
            },
          },
          {
            endDate: {
              gte: startDate,
              lte: endDate,
            },
          },
          {
            AND: [
              { startDate: { lte: startDate } },
              { endDate: { gte: endDate } },
            ],
          },
        ],
      },
      orderBy: { startDate: 'asc' },
    });
    return events.map(this.mapToEntity);
  }

  async findByExternalId(externalId: string): Promise<CalendarEvent | null> {
    const event = await prisma.calendarEvent.findFirst({
      where: { externalId },
    });
    return event ? this.mapToEntity(event) : null;
  }

  async create(input: CreateCalendarEventInput): Promise<CalendarEvent> {
    const event = await prisma.calendarEvent.create({
      data: {
        title: input.title,
        description: input.description,
        startDate: input.startDate,
        endDate: input.endDate,
        allDay: input.allDay ?? false,
        color: input.color ?? '#3b82f6',
        externalId: input.externalId,
        syncSource: input.syncSource,
      },
    });
    return this.mapToEntity(event);
  }

  async update(id: string, input: UpdateCalendarEventInput): Promise<CalendarEvent> {
    const event = await prisma.calendarEvent.update({
      where: { id },
      data: input,
    });
    return this.mapToEntity(event);
  }

  async delete(id: string): Promise<void> {
    await prisma.calendarEvent.delete({ where: { id } });
  }

  private mapToEntity(event: any): CalendarEvent {
    return {
      id: event.id,
      title: event.title,
      description: event.description ?? undefined,
      startDate: event.startDate,
      endDate: event.endDate,
      allDay: event.allDay,
      color: event.color,
      createdAt: event.createdAt,
      updatedAt: event.updatedAt,
      externalId: event.externalId ?? undefined,
      syncSource: event.syncSource ?? undefined,
    };
  }
}
