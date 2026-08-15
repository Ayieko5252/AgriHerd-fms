'use client';

import { useState } from 'react';
import { Sparkles, Send, Bot, User2 } from 'lucide-react';

interface Msg { role: 'user' | 'assistant'; text: string }

const SUGGESTIONS = [
  'Which animals need vaccination this week?',
  'Predict milk production next month',
  'Which cows are likely sick?',
  'Generate a least-cost feed plan',
];

// Canned, grounded-style answers referencing the demo data (real model wiring = Phase 9).
const ANSWERS: Record<string, string> = {
  'Which animals need vaccination this week?':
    'Three items are due this week: Flock F-04 (28 birds) for Newcastle tomorrow, Herd A (168 cattle) for FMD in 5 days, and Pen 1 (120 goats) deworming in 8 days. Sources: Vaccination schedule.',
  'Predict milk production next month':
    'Based on the last 9 weeks (2,088 L/day avg, +8% MoM trend) and 47 active pregnancies freshening soon, projected September output is ~2,240 L/day (±4%). Confidence: medium.',
  'Which cows are likely sick?':
    'The risk model flags 3 cows in Barn B: reduced rumination (collar) plus a yield drop >15%. KE-DC-0312 is highest priority. I recommend a vet check today. Source: Health · IoT collars.',
  'Generate a least-cost feed plan':
    'For the dairy herd, a ration of 6.0 kg dairy meal + 4.5 kg hay + 1.5 kg maize bran meets energy and protein targets at ~KES 9/cow/day less than the current mix. Source: Feed optimizer.',
};

export default function AiAssistantPage() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'assistant', text: 'Hi! Ask me about your animals, production, health or finances. I answer from your farm’s data.' },
  ]);
  const [input, setInput] = useState('');

  function ask(q: string) {
    const question = q.trim();
    if (!question) return;
    const answer =
      ANSWERS[question] ??
      'I can answer that once the prediction service is connected (Phase 9). For now try one of the suggested questions — those run against your demo data.';
    setMessages((m) => [...m, { role: 'user', text: question }, { role: 'assistant', text: answer }]);
    setInput('');
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-3xl flex-col">
      <div className="mb-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-primary">Overview</span>
        <h1 className="mt-1 flex items-center gap-2 text-2xl font-extrabold text-ink-900 md:text-3xl">
          <Sparkles className="h-6 w-6 text-brand-accent" /> AI Assistant
        </h1>
        <p className="text-sm text-ink-500">Natural-language answers grounded in your farm records.</p>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto rounded-card border border-line bg-surface p-5 shadow-card">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${m.role === 'user' ? 'bg-brand-primary text-white' : 'bg-brand-accent-soft text-brand-primary'}`}>
              {m.role === 'user' ? <User2 className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </span>
            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${m.role === 'user' ? 'bg-brand-primary text-white' : 'bg-brand-accent-soft/50 text-ink-800'}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button key={s} onClick={() => ask(s)} className="rounded-pill border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-700 hover:border-brand-primary hover:text-brand-primary">
            {s}
          </button>
        ))}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="mt-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your farm…"
          className="flex-1 rounded-pill border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-accent/30"
        />
        <button type="submit" className="grid h-12 w-12 place-items-center rounded-full bg-brand-primary text-white hover:bg-brand-700">
          <Send className="h-5 w-5" />
        </button>
      </form>
      <p className="mt-2 text-center text-xs text-ink-500">Preview answers use demo data. Phase 9 connects the tool-calling model over your live records.</p>
    </div>
  );
}
