import { getGoogleLoginUrl } from '../services/api';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stone-500">Life Assistant</p>
        <h1 className="mt-4 text-3xl font-semibold text-accent">Décidez quoi faire maintenant.</h1>
        <p className="mt-3 text-sm text-stone-600">
          Connectez Gmail + Google Calendar pour obtenir vos priorités et suggestions automatiques.
        </p>

        <a
          href={getGoogleLoginUrl()}
          className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-accent px-4 py-3 text-sm font-medium text-white"
        >
          Continuer avec Google
        </a>
      </div>
    </main>
  );
}
