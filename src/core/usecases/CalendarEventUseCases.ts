import { ICalendarEventRepository } from '../repositories/ICalendarEventRepository';
import { CreateCalendarEventInput, UpdateCalendarEventInput, CalendarEvent } from '../entities/CalendarEvent';

export class CalendarEventUseCases {
  constructor(private calendarEventRepository: ICalendarEventRepository) {}

  async getAllEvents(): Promise<CalendarEvent[]> {
    return this.calendarEventRepository.findAll();
  }

  async getEventById(id: string): Promise<CalendarEvent | null> {
    return this.calendarEventRepository.findById(id);
  }

  async getEventsByDateRange(startDate: Date, endDate: Date): Promise<CalendarEvent[]> {
    return this.calendarEventRepository.findByDateRange(startDate, endDate);
  }

  async getEventByExternalId(externalId: string): Promise<CalendarEvent | null> {
    return this.calendarEventRepository.findByExternalId(externalId);
  }

  async createEvent(input: CreateCalendarEventInput): Promise<CalendarEvent> {
    if (!input.title || input.title.trim() === '') {
      throw new Error('Event title cannot be empty');
    }
    if (input.startDate >= input.endDate) {
      throw new Error('Start date must be before end date');
    }
    return this.calendarEventRepository.create(input);
  }

  async updateEvent(id: string, input: UpdateCalendarEventInput): Promise<CalendarEvent> {
    const existingEvent = await this.calendarEventRepository.findById(id);
    if (!existingEvent) {
      throw new Error('Event not found');
    }
    return this.calendarEventRepository.update(id, input);
  }

  async deleteEvent(id: string): Promise<void> {
    const existingEvent = await this.calendarEventRepository.findById(id);
    if (!existingEvent) {
      throw new Error('Event not found');
    }
    return this.calendarEventRepository.delete(id);
  }
}
