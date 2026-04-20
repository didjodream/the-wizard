import { getGoogleApis } from './googleClient.js';

function formatEvent(event) {
  return {
    id: event.id,
    title: event.summary || '(Sans titre)',
    start: event.start?.dateTime || event.start?.date,
    end: event.end?.dateTime || event.end?.date,
    location: event.location || '',
  };
}

export async function getCalendarOverview(tokens) {
  const { calendar } = getGoogleApis(tokens);
  const now = new Date();
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);

  const endOfWeek = new Date(startOfDay);
  endOfWeek.setDate(endOfWeek.getDate() + 7);

  const [todayRes, weekRes] = await Promise.all([
    calendar.events.list({
      calendarId: 'primary',
      singleEvents: true,
      orderBy: 'startTime',
      timeMin: startOfDay.toISOString(),
      timeMax: endOfDay.toISOString(),
      maxResults: 20,
    }),
    calendar.events.list({
      calendarId: 'primary',
      singleEvents: true,
      orderBy: 'startTime',
      timeMin: startOfDay.toISOString(),
      timeMax: endOfWeek.toISOString(),
      maxResults: 50,
    }),
  ]);

  return {
    today: (todayRes.data.items || []).map(formatEvent),
    week: (weekRes.data.items || []).map(formatEvent),
  };
}
