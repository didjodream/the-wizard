const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export function getGoogleLoginUrl() {
  return `${API_URL}/auth/google`;
}

export async function fetchDashboard(token) {
  const response = await fetch(`${API_URL}/dashboard`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Impossible de récupérer le dashboard');
  }

  return response.json();
}

export async function askAssistant(token, prompt) {
  const response = await fetch(`${API_URL}/dashboard/assistant`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    throw new Error('Impossible de contacter l’assistant');
  }

  return response.json();
}
