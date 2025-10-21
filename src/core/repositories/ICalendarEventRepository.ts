import { CalendarEvent, CreateCalendarEventInput, UpdateCalendarEventInput } from '../entities/CalendarEvent';

export interface ICalendarEventRepository {
  findAll(): Promise<CalendarEvent[]>;
  findById(id: string): Promise<CalendarEvent | null>;
  findByDateRange(startDate: Date, endDate: Date): Promise<CalendarEvent[]>;
  findByExternalId(externalId: string): Promise<CalendarEvent | null>;
  create(input: CreateCalendarEventInput): Promise<CalendarEvent>;
  update(id: string, input: UpdateCalendarEventInput): Promise<CalendarEvent>;
  delete(id: string): Promise<void>;
}
