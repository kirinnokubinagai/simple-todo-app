export interface CalendarSync {
  id: string;
  provider: string;
  accessToken: string;
  refreshToken?: string;
  expiresAt?: Date;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCalendarSyncInput {
  provider: string;
  accessToken: string;
  refreshToken?: string;
  expiresAt?: Date;
  email: string;
}
