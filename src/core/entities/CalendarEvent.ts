export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  allDay: boolean;
  color: string;
  createdAt: Date;
  updatedAt: Date;
  externalId?: string;
  syncSource?: string;
}

export interface CreateCalendarEventInput {
  title: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  allDay?: boolean;
  color?: string;
  externalId?: string;
  syncSource?: string;
}

export interface UpdateCalendarEventInput {
  title?: string;
  description?: string;
  startDate?: Date;
  endDate?: Date;
  allDay?: boolean;
  color?: string;
}
