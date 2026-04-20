import { getAuthUrl, getGoogleApis, getTokensFromCode } from '../services/googleClient.js';
import { upsertUser } from '../services/userService.js';
import { signUserToken } from '../auth/jwt.js';

export function startGoogleAuth(req, res) {
  const authUrl = getAuthUrl();
  return res.redirect(authUrl);
}

export async function googleCallback(req, res) {
  const { code } = req.query;

  if (!code) {
    return res.status(400).json({ message: 'Code OAuth manquant' });
  }

  try {
    const tokens = await getTokensFromCode(code);
    const { oauth2 } = getGoogleApis(tokens);
    const profileRes = await oauth2.userinfo.get();
    const profile = profileRes.data;

    const user = await upsertUser(profile, tokens);
    const appToken = signUserToken(user);
    const clientUrl = process.env.CLIENT_URL;

    return res.redirect(`${clientUrl}/oauth-success?token=${appToken}`);
  } catch (error) {
    return res.status(500).json({ message: 'Erreur OAuth', details: error.message });
  }
}
