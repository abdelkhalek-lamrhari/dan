'use client';
import { useState } from 'react';

const Logo = () => (
  <span className="logo" style={{ fontSize: 38 }}>
    d<b>a</b>n<span className="dot">.</span>
  </span>
);

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"/>
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C40.9 35.7 44 30.3 44 24c0-1.3-.1-2.3-.4-3.5z"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.4 12.9c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9s-2-.9-3.4-.9c-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.2 3.1-2.5.6-.9 1-1.8 1.3-2.7-3.1-1-3.9-5.5-2.9-4.5zM13.9 4.8c.7-.9 1.2-2.1 1.1-3.3-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.2 1.1.1 2.3-.6 3-1.5z"/>
  </svg>
);

const EyeIcon = ({ off }: { off?: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {off ? (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    ) : (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    )}
  </svg>
);

export default function Login() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [show, setShow] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const isLogin = mode === 'login';

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setNote(
      isLogin
        ? "✓ Connexion (démo) — l'authentification n'est pas encore reliée à un serveur."
        : "✓ Compte créé (démo) — l'authentification n'est pas encore reliée à un serveur.",
    );
  };

  return (
    <div className="auth">
      <div className="auth-glow" />
      <div className="auth-card">
        <a className="auth-logo" href="/"><Logo /></a>

        <div className="auth-tabs">
          <button className={'auth-tab' + (isLogin ? ' active' : '')} onClick={() => { setMode('login'); setNote(null); }}>
            Connexion
          </button>
          <button className={'auth-tab' + (!isLogin ? ' active' : '')} onClick={() => { setMode('register'); setNote(null); }}>
            Inscription
          </button>
        </div>

        <p className="auth-sub">
          {isLogin ? 'Heureux de vous revoir 🌿 Accédez à votre compte.' : 'Créez votre compte dan en quelques secondes.'}
        </p>

        <div className="auth-social-row">
          <button type="button" className="auth-social"><GoogleIcon /> Google</button>
          <button type="button" className="auth-social"><AppleIcon /> Apple</button>
        </div>

        <div className="auth-or"><span>ou avec votre e-mail</span></div>

        <form onSubmit={submit}>
          {!isLogin && (
            <label className="auth-field">
              <span>Nom complet</span>
              <input type="text" placeholder="Jean Dupont" required />
            </label>
          )}

          <label className="auth-field">
            <span>Adresse e-mail</span>
            <input type="email" placeholder="vous@email.com" required autoComplete="email" />
          </label>

          <label className="auth-field">
            <span>Mot de passe</span>
            <div className="auth-pass">
              <input
                type={show ? 'text' : 'password'}
                placeholder="••••••••"
                required
                minLength={6}
                autoComplete={isLogin ? 'current-password' : 'new-password'}
              />
              <button type="button" className="auth-eye" onClick={() => setShow(s => !s)} aria-label="Afficher le mot de passe">
                <EyeIcon off={show} />
              </button>
            </div>
          </label>

          {isLogin ? (
            <div className="auth-row">
              <label className="auth-check"><input type="checkbox" /> <span>Se souvenir de moi</span></label>
              <a href="#" className="auth-forgot" onClick={e => { e.preventDefault(); setNote('Un lien de réinitialisation vous serait envoyé (démo).'); }}>
                Mot de passe oublié ?
              </a>
            </div>
          ) : (
            <label className="auth-check auth-terms">
              <input type="checkbox" required /> <span>J'ai 18 ans ou plus et j'accepte les CGV &amp; la politique de confidentialité.</span>
            </label>
          )}

          <button className="btn btn-neon auth-submit" type="submit">
            {isLogin ? 'Se connecter' : 'Créer mon compte'}
          </button>
        </form>

        {note && <div className="auth-note">{note}</div>}

        <p className="auth-foot">
          {isLogin ? "Pas encore de compte ? " : 'Déjà inscrit ? '}
          <a href="#" onClick={e => { e.preventDefault(); setMode(isLogin ? 'register' : 'login'); setNote(null); }}>
            {isLogin ? 'Créer un compte' : 'Se connecter'}
          </a>
        </p>

        <a className="auth-back" href="/">← Retour à la boutique</a>
      </div>
    </div>
  );
}
