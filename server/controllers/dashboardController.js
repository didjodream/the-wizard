import { findUserById } from '../services/userService.js';
import { getRecentImportantEmails } from '../services/gmailService.js';
import { getCalendarOverview } from '../services/calendarService.js';
import { generateLifeInsights } from '../services/lifeEngine.js';

export async function getDashboard(req, res) {
  try {
    const user = await findUserById(req.user.id);

    if (!user?.access_token) {
      return res.status(404).json({ message: 'Compte Google non connecté' });
    }

    const tokens = {
      access_token: user.access_token,
      refresh_token: user.refresh_token,
      expiry_date: user.token_expiry_date,
    };

    const [emails, calendar] = await Promise.all([
      getRecentImportantEmails(tokens),
      getCalendarOverview(tokens),
    ]);

    const life = generateLifeInsights(emails, calendar);

    return res.json({
      user: {
        firstName: user.first_name,
        email: user.email,
        picture: user.picture,
      },
      emails,
      calendar,
      life,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Erreur dashboard', details: error.message });
  }
}

export function assistantReply(req, res) {
  const { prompt = '' } = req.body;
  const normalized = prompt.toLowerCase();

  if (normalized.includes('organise ma journée')) {
    return res.json({
      reply: 'Commence par traiter tes emails urgents, puis prépare ton prochain rendez-vous. Réserve 30 min de focus après déjeuner.',
    });
  }

  if (normalized.includes('résume mes mails')) {
    return res.json({
      reply: 'Tu as plusieurs emails non lus. Priorité aux messages avec deadline et demandes explicites de réponse.',
    });
  }

  return res.json({
    reply: 'Je te recommande de traiter en priorité les emails urgents et de sécuriser ton agenda avec un bloc focus.',
  });
}
