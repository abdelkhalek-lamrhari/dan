'use client';
import { useEffect, useRef, useState } from 'react';
import { waLink } from '../lib/config';

type Msg = { from: 'bot' | 'user'; text: string; wa?: string };

const QUICK = ['🚚 Livraison', '💳 Paiement', '🌿 Vos produits', '⚖️ Légalité'];

// Strip basic markdown so bubbles read as clean plain text.
const clean = (s: string) =>
  s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1').replace(/__(.+?)__/g, '$1').replace(/\*+/g, '');

const GREETING: Msg = {
  from: 'bot',
  text: "Bonjour 👋 Je suis l'assistant dan. Une question sur nos produits, la livraison ou la légalité ? Je suis là pour vous aider !",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, open]);

  const send = async (raw: string) => {
    const v = raw.trim();
    if (!v || loading) return;
    setText('');

    const history = [...msgs, { from: 'user', text: v } as Msg];
    setMsgs([...history, { from: 'bot', text: '' }]); // empty bot bubble -> typing dots
    setLoading(true);

    const ac = new AbortController();
    const timeout = setTimeout(() => ac.abort(), 35_000);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ac.signal,
        body: JSON.stringify({
          messages: history.map(m => ({ role: m.from === 'user' ? 'user' : 'assistant', content: m.text })),
        }),
      });
      if (!res.ok || !res.body) throw new Error('bad response');

      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setMsgs(m => {
          const c = [...m];
          c[c.length - 1] = { from: 'bot', text: acc };
          return c;
        });
      }
      if (!acc.trim()) throw new Error('empty');
      // Offer a WhatsApp shortcut when the assistant points the user there.
      if (/whatsapp|conseiller|commande/i.test(acc)) {
        setMsgs(m => {
          const c = [...m];
          c[c.length - 1] = { ...c[c.length - 1], wa: 'Bonjour dan 👋' };
          return c;
        });
      }
    } catch {
      setMsgs(m => {
        const c = [...m];
        c[c.length - 1] = {
          from: 'bot',
          text: "Désolé, je rencontre un petit souci technique 😕 Vous pouvez nous joindre directement sur WhatsApp, on vous répond tout de suite !",
          wa: 'Bonjour dan 👋',
        };
        return c;
      });
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button className="chat-fab" onClick={() => { setOpen(true); setSeen(true); }} aria-label="Ouvrir le chat">
          <span className="chat-fab-ic">💬</span>
          {!seen && <span className="chat-fab-dot" />}
        </button>
      )}

      {open && (
        <div className="chat-panel" role="dialog" aria-label="Assistant dan">
          <div className="chat-head">
            <div className="chat-id">
              <span className="chat-av">d<i>.</i></span>
              <div className="chat-meta">
                <strong>Assistant dan</strong>
                <span className="chat-on">● En ligne</span>
              </div>
            </div>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Fermer">✕</button>
          </div>

          <div className="chat-body" ref={bodyRef}>
            {msgs.map((m, i) => (
              <div key={i} className={'msg ' + m.from}>
                <div className={'bubble' + (m.from === 'bot' && !m.text ? ' typing' : '')}>
                  {m.from === 'bot' && !m.text ? (
                    <><span /><span /><span /></>
                  ) : m.from === 'bot' ? (
                    clean(m.text)
                  ) : (
                    m.text
                  )}
                </div>
                {m.wa && (
                  <a className="msg-wa" href={waLink(m.wa)} target="_blank" rel="noopener noreferrer">
                    <span>💬</span> Continuer sur WhatsApp
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="chat-quick">
            {QUICK.map(q => (
              <button key={q} onClick={() => send(q)} disabled={loading}>{q}</button>
            ))}
            <a className="chat-quick-wa" href={waLink('Bonjour dan 👋')} target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
          </div>

          <form className="chat-input" onSubmit={e => { e.preventDefault(); send(text); }}>
            <input
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Écrivez votre message…"
              aria-label="Votre message"
              disabled={loading}
            />
            <button type="submit" aria-label="Envoyer" disabled={loading || !text.trim()}>➤</button>
          </form>
        </div>
      )}
    </>
  );
}
