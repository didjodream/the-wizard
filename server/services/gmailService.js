import { getGoogleApis } from './googleClient.js';

const replyKeywords = ['peux-tu', 'merci de répondre', 'réponds', 'reply', 'urgent'];
const deadlineKeywords = ['deadline', 'avant', 'due', 'échéance', 'today', 'demain'];
const inviteKeywords = ['invitation', 'meeting', 'rendez-vous', 'calendar'];
const followupKeywords = ['relance', 'suivi', 'follow-up', 'reminder'];

function parseHeader(headers = [], headerName) {
  return headers.find((h) => h.name === headerName)?.value || '';
}

function detectFlags(content) {
  const text = content.toLowerCase();

  const needsReply = replyKeywords.some((word) => text.includes(word));
  const hasDeadline = deadlineKeywords.some((word) => text.includes(word));
  const hasInvitation = inviteKeywords.some((word) => text.includes(word));
  const needsFollowup = followupKeywords.some((word) => text.includes(word));

  let urgency = 'low';
  if (hasDeadline || hasInvitation) urgency = 'medium';
  if (needsReply && hasDeadline) urgency = 'high';

  return { needsReply, hasDeadline, hasInvitation, needsFollowup, urgency };
}

export async function getRecentImportantEmails(tokens) {
  const { gmail } = getGoogleApis(tokens);
  const listRes = await gmail.users.messages.list({
    userId: 'me',
    maxResults: 20,
    q: 'is:unread OR is:important',
  });

  const messages = listRes.data.messages || [];

  const detailed = await Promise.all(
    messages.map(async (msg) => {
      const message = await gmail.users.messages.get({ userId: 'me', id: msg.id });
      const payload = message.data.payload || {};
      const headers = payload.headers || [];
      const subject = parseHeader(headers, 'Subject') || '(Sans objet)';
      const from = parseHeader(headers, 'From') || 'Expéditeur inconnu';
      const snippet = message.data.snippet || '';
      const flags = detectFlags(`${subject} ${snippet}`);

      return {
        id: msg.id,
        subject,
        from,
        snippet,
        ...flags,
      };
    }),
  );

  return detailed;
}
