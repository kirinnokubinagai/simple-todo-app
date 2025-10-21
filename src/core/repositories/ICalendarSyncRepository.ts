import { CalendarSync, CreateCalendarSyncInput } from '../entities/CalendarSync';

export interface ICalendarSyncRepository {
  findAll(): Promise<CalendarSync[]>;
  findById(id: string): Promise<CalendarSync | null>;
  findByProvider(provider: string): Promise<CalendarSync | null>;
  create(input: CreateCalendarSyncInput): Promise<CalendarSync>;
  update(id: string, accessToken: string, refreshToken?: string, expiresAt?: Date): Promise<CalendarSync>;
  delete(id: string): Promise<void>;
}
