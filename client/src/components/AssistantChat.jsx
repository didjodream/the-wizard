import { useState } from 'react';

export default function AssistantChat({ onSend }) {
  const [prompt, setPrompt] = useState('');
  const [reply, setReply] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!prompt.trim()) return;

    const response = await onSend(prompt);
    setReply(response.reply);
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-stone-500 focus:outline-none"
          placeholder="Ex: organise ma journée"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button className="rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white">Envoyer</button>
      </form>
      {reply && <p className="rounded-xl bg-beige/40 p-3 text-sm text-stone-700">{reply}</p>}
    </div>
  );
}
