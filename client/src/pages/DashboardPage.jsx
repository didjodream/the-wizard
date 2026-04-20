import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AssistantChat from '../components/AssistantChat';
import Card from '../components/Card';
import UrgencyBadge from '../components/UrgencyBadge';
import { useAuth } from '../hooks/useAuth';
import { askAssistant, fetchDashboard } from '../services/api';

export default function DashboardPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const payload = await fetchDashboard(token);
        setData(payload);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [token]);

  const greeting = useMemo(() => {
    if (!data?.user?.firstName) return 'Bonjour';
    return `Bonjour ${data.user.firstName}`;
  }, [data]);

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  async function handleAssistant(prompt) {
    return askAssistant(token, prompt);
  }

  if (loading) return <p className="p-8 text-sm">Chargement du dashboard...</p>;
  if (error) return <p className="p-8 text-sm text-red-600">{error}</p>;

  const { calendar, emails, life } = data;

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-sm">
        <div>
          <p className="text-2xl font-semibold text-accent">{greeting}</p>
          <p className="text-sm text-stone-600">
            Tu as {life.summary.eventsTodayCount} événements et {life.summary.actionsTodayCount} actions aujourd’hui.
          </p>
        </div>
        <button onClick={handleLogout} className="rounded-xl border border-stone-300 px-3 py-2 text-sm">
          Déconnexion
        </button>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Card title="Aujourd’hui">
          <ul className="space-y-3">
            {calendar.today.map((event) => (
              <li key={event.id} className="rounded-xl bg-stone-50 p-3 text-sm">
                <p className="font-medium">{event.title}</p>
                <p className="text-stone-600">
                  {new Date(event.start).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                  {event.location ? ` · ${event.location}` : ''}
                </p>
              </li>
            ))}
            {calendar.today.length === 0 && <li className="text-sm text-stone-500">Aucun événement aujourd’hui.</li>}
          </ul>
        </Card>

        <Card title="À traiter" action={<button className="rounded-lg bg-beige px-2 py-1 text-xs">Trier urgent</button>}>
          <ul className="space-y-3">
            {emails.slice(0, 6).map((email) => (
              <li key={email.id} className="rounded-xl bg-stone-50 p-3">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">{email.subject}</p>
                  <UrgencyBadge level={email.urgency} />
                </div>
                <p className="text-xs text-stone-500">{email.from}</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Priorités">
          <ul className="space-y-2">
            {life.priorities.map((item, index) => (
              <li key={`${item.label}-${index}`} className="flex items-center justify-between rounded-xl bg-stone-50 p-3 text-sm">
                <span>{item.label}</span>
                <UrgencyBadge level={item.level} />
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Suggestions IA">
          <ul className="list-disc space-y-2 pl-5 text-sm text-stone-700">
            {life.suggestions.map((suggestion, index) => (
              <li key={`${suggestion}-${index}`}>{suggestion}</li>
            ))}
          </ul>
        </Card>

        <Card
          title="Assistant"
          action={<button className="rounded-lg bg-accent px-2 py-1 text-xs text-white">Planifier ma journée</button>}
        >
          <AssistantChat onSend={handleAssistant} />
        </Card>

        <Card title="Semaine">
          <ul className="space-y-2 text-sm">
            {calendar.week.slice(0, 6).map((event) => (
              <li key={event.id} className="rounded-xl bg-stone-50 p-3">
                <p className="font-medium">{event.title}</p>
                <p className="text-xs text-stone-500">{new Date(event.start).toLocaleString('fr-FR')}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </main>
  );
}
