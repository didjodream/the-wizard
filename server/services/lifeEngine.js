function eventImportance(event) {
  const hour = new Date(event.start).getHours();
  if (hour <= 10) return 'high';
  if (hour <= 15) return 'medium';
  return 'normal';
}

export function generateLifeInsights(emails, calendarOverview) {
  const urgentEmails = emails.filter((email) => email.urgency === 'high');
  const mediumEmails = emails.filter((email) => email.urgency === 'medium');
  const todayEvents = calendarOverview.today;

  const priorities = [
    ...urgentEmails.slice(0, 2).map((email) => ({
      type: 'email',
      label: `Répondre à: ${email.subject}`,
      level: 'high',
    })),
    ...todayEvents.slice(0, 2).map((event) => ({
      type: 'event',
      label: `Préparer: ${event.title}`,
      level: eventImportance(event),
    })),
  ].slice(0, 5);

  const suggestions = [
    ...urgentEmails.slice(0, 1).map((email) => `Répondre immédiatement au mail "${email.subject}"`),
    ...mediumEmails.slice(0, 1).map((email) => `Bloquer 30 min pour traiter "${email.subject}"`),
    ...(todayEvents[0] ? [`Préparer le rendez-vous: ${todayEvents[0].title}`] : []),
    'Bloquer 30 minutes de travail focus cet après-midi',
    'Faire une revue rapide des emails non lus en fin de journée',
  ].slice(0, 5);

  const implicitTasks = emails
    .filter((email) => email.needsReply || email.needsFollowup)
    .map((email) => ({
      source: email.subject,
      action: email.needsReply ? 'Envoyer une réponse' : 'Faire une relance',
      urgency: email.urgency,
    }))
    .slice(0, 5);

  return {
    summary: {
      eventsTodayCount: todayEvents.length,
      actionsTodayCount: urgentEmails.length + implicitTasks.length,
    },
    priorities,
    suggestions,
    implicitTasks,
  };
}
