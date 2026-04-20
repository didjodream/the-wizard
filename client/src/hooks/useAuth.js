const TOKEN_KEY = 'life_assistant_token';

export function useAuth() {
  const token = localStorage.getItem(TOKEN_KEY);

  function saveToken(newToken) {
    localStorage.setItem(TOKEN_KEY, newToken);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
  }

  return { token, saveToken, logout };
}
