'use client';

import React, { useState } from 'react';
import { Calendar } from '@/presentation/components/atoms/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/atoms/card';
import { CalendarEvent } from '@/core/entities/CalendarEvent';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';

interface CalendarViewProps {
  events: CalendarEvent[];
  onDateSelect?: (date: Date) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  events,
  onDateSelect,
}) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    if (date && onDateSelect) {
      onDateSelect(date);
    }
  };

  const eventsOnSelectedDate = selectedDate
    ? events.filter((event) => {
        const eventStart = new Date(event.startDate);
        const eventEnd = new Date(event.endDate);
        return (
          selectedDate >= eventStart &&
          selectedDate <= eventEnd
        );
      })
    : [];

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Card>
        <CardHeader>
          <CardTitle>カレンダー</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            locale={ja}
            className="rounded-md border"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {selectedDate
              ? format(selectedDate, 'yyyy年M月d日', { locale: ja })
              : 'イベント'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {eventsOnSelectedDate.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              この日のイベントはありません
            </div>
          ) : (
            <div className="space-y-3">
              {eventsOnSelectedDate.map((event) => (
                <div
                  key={event.id}
                  className="p-3 rounded-lg border"
                  style={{ borderLeftColor: event.color, borderLeftWidth: '4px' }}
                >
                  <h4 className="font-semibold">{event.title}</h4>
                  {event.description && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {event.description}
                    </p>
                  )}
                  <div className="text-xs text-muted-foreground mt-2">
                    {event.allDay ? (
                      '終日'
                    ) : (
                      <>
                        {format(new Date(event.startDate), 'HH:mm')} -{' '}
                        {format(new Date(event.endDate), 'HH:mm')}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
