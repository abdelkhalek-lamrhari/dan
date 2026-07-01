'use client';
import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, PRODUCTS, type Category } from '../lib/products';
import { waLink } from '../lib/config';
import Chatbot from './Chatbot';

const Logo = ({ size = 30 }: { size?: number }) => (
  <span className="logo" style={{ fontSize: size }}>
    d<b>a</b>n<span className="dot">.</span>
  </span>
);

export default function Home() {
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [age, setAge] = useState<boolean | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const skip = new URLSearchParams(window.location.search).get('gate') === 'off';
    setAge(skip || localStorage.getItem('dan_age_ok') === '1');
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  const products = useMemo(
    () => (filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter)),
    [filter],
  );
  const add = (id: string) => {
    setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
    const p = PRODUCTS.find(x => x.id === id);
    if (p) setToast(`✓ ${p.name} ajouté au panier`);
  };
  const setQty = (id: string, q: number) =>
    setCart(c => {
      const n = { ...c };
      if (q <= 0) delete n[id];
      else n[id] = q;
      return n;
    });
  const items = Object.entries(cart).map(([id, qty]) => ({ p: PRODUCTS.find(x => x.id === id)!, qty }));
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.p.price * i.qty, 0);

  const checkout = () => {
    if (!count) return;
    const lines = items.map(
      ({ p, qty }) => `• ${qty}× ${p.name} — ${p.price.toFixed(2)}€${p.unit || ''} = ${(p.price * qty).toFixed(2)}€`,
    );
    const msg =
      `Bonjour dan 👋\n\nJe souhaite passer commande :\n${lines.join('\n')}\n\n` +
      `Total : ${total.toFixed(2)}€\n\nMerci de me confirmer la disponibilité et le mode de règlement.`;
    window.open(waLink(msg), '_blank');
  };

  const goCat = (cat: Category | 'all') => {
    setFilter(cat);
    setMenuOpen(false);
    setTimeout(() => document.getElementById('boutique')?.scrollIntoView({ behavior: 'smooth' }), 30);
  };

  const NAV: { label: string; cat?: Category; href?: string }[] = [
    { label: 'Fleurs', cat: 'fleurs' },
    { label: 'Résine', cat: 'resine' },
    { label: 'Vapes', cat: 'vapes' },
    { label: 'Huiles', cat: 'huiles' },
    { label: 'À propos', href: '#apropos' },
  ];

  return (
    <>
      {age === false && (
        <div className="agegate">
          <div className="agebox">
            <Logo size={40} />
            <h2>Avez-vous 18 ans&nbsp;?</h2>
            <p>La vente de produits CBD est réservée aux personnes majeures. Produits légaux issus du chanvre (moins de 0,3% THC).</p>
            <div className="row">
              <button className="btn btn-neon" onClick={() => { localStorage.setItem('dan_age_ok', '1'); setAge(true); }}>
                J&apos;ai 18 ans ou plus
              </button>
              <a className="btn btn-ghost" href="https://www.google.com">Quitter</a>
            </div>
          </div>
        </div>
      )}

      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top"><Logo /></a>
          <nav className="nav-links">
            {NAV.map(n => (
              <a
                key={n.label}
                href={n.href || '#boutique'}
                onClick={n.cat ? e => { e.preventDefault(); goCat(n.cat!); } : undefined}>
                {n.label}
              </a>
            ))}
          </nav>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <a className="acct-btn" href="/login" aria-label="Connexion / Mon compte">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            </a>
            <button className="btn btn-neon btn-sm cart-btn" onClick={() => setCartOpen(true)}>
              Panier{count > 0 && <span className="cart-badge">{count}</span>}
            </button>
            <button className="burger" onClick={() => setMenuOpen(true)}>☰</button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mmenu">
          <button className="icon-btn" style={{ alignSelf: 'flex-end', fontSize: 30 }} onClick={() => setMenuOpen(false)}>✕</button>
          {NAV.map(n => (
            <a key={n.label} href={n.href || '#boutique'} onClick={n.cat ? e => { e.preventDefault(); goCat(n.cat!); } : () => setMenuOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href="/login" onClick={() => setMenuOpen(false)}>Connexion</a>
        </div>
      )}

      <div id="top" className="hero">
        <div className="hero-bg"><img src="/img/hero.jpg" alt="" /></div>
        <div className="wrap hero-content">
          <span className="eyebrow">● CBD Premium · Légal · moins de 0,3% THC</span>
          <h1>Le CBD,<br />version <span className="neon glow">premium.</span></h1>
          <p>Fleurs indoor, résines pressées main, vapes et huiles full spectrum. Sélectionnés, testés en laboratoire, livrés discrètement en 24–48h.</p>
          <div className="hero-cta">
            <a className="btn btn-neon" href="#boutique">Découvrir la boutique</a>
            <a className="btn btn-ghost" href="#boutique" onClick={e => { e.preventDefault(); goCat('fleurs'); }}>Voir les fleurs</a>
          </div>
          <div className="hero-legal">Produits issus du chanvre, conformes à la législation française. Réservé aux +18 ans · Ne pas conduire après usage.</div>
        </div>
      </div>

      <section className="wrap" id="cats">
        <div className="sec-head"><div className="kicker">Catégories</div><h2>Explorez la gamme</h2></div>
        <div className="cats">
          {CATEGORIES.map(c => (
            <button key={c.key} className="cat" onClick={() => goCat(c.key)}>
              <div className="emoji">{c.emoji}</div>
              <h3>{c.label}</h3>
              <span>{c.tagline}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="wrap" id="boutique">
        <div className="sec-head">
          <div className="kicker">Boutique</div>
          <h2>Nos produits</h2>
          <p>Chaque lot est analysé en laboratoire indépendant. Taux de THC conforme à la loi française.</p>
        </div>
        <div className="tabs">
          <button className={'tab' + (filter === 'all' ? ' active' : '')} onClick={() => setFilter('all')}>Tout</button>
          {CATEGORIES.map(c => (
            <button key={c.key} className={'tab' + (filter === c.key ? ' active' : '')} onClick={() => setFilter(c.key)}>{c.label}</button>
          ))}
        </div>
        <div className="grid">
          {products.map(p => (
            <div key={p.id} className="pcard">
              <div className="imgwrap">
                {p.badge && <span className="pbadge">{p.badge}</span>}
                <img src={p.image} alt={p.name} loading="lazy" />
              </div>
              <div className="pbody">
                {p.cbd && <div className="ptax">{p.cbd}</div>}
                <h3>{p.name}</h3>
                <div className="pdesc">{p.desc}</div>
                <div className="prow">
                  <div className="price">{p.price.toFixed(2)}€ <small>{p.unit || ''}</small></div>
                  <button className="btn btn-neon btn-sm" onClick={() => add(p.id)}>Ajouter</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className="values">
          {[
            ['🌱', '100% Légal', 'Chanvre conforme, THC < 0,3%, analyses en laboratoire.'],
            ['🚚', 'Livraison discrète', 'Expédition en 24–48h, emballage neutre et anonyme.'],
            ['🔒', 'Paiement sécurisé', 'Transactions cryptées, carte bancaire et sans contact.'],
            ['⭐', 'Qualité premium', 'Sélection rigoureuse. Satisfait ou remboursé.'],
          ].map(([i, t, d]) => (
            <div className="value" key={t}>
              <div className="vicon">{i}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" id="apropos">
        <div className="about">
          <div className="media"><img src="/img/about-hash.jpg" alt="dan CBD" /></div>
          <div>
            <div className="kicker neon" style={{ fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', fontSize: 13 }}>La maison dan</div>
            <h2>Le CBD, sans compromis.</h2>
            <p>dan, c&apos;est une sélection pointue de fleurs, résines et extraits de chanvre, choisis pour leur pureté et leurs arômes. Pas de remplissage, pas de promesses douteuses — juste du CBD de qualité, testé et traçable.</p>
            <ul>
              <li>Fleurs indoor &amp; greenhouse cultivées avec soin</li>
              <li>Résines pressées à la main</li>
              <li>Analyses cannabinoïdes pour chaque lot</li>
              <li>Conseil client par des passionnés</li>
            </ul>
            <div style={{ marginTop: 24 }}><a className="btn btn-neon" href="#boutique">Commander maintenant</a></div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="cta-band">
          <h2>-10% sur votre 1ʳᵉ commande</h2>
          <p>Inscrivez-vous et recevez votre code promo, plus les nouveautés en avant-première.</p>
          <form className="nlform" onSubmit={e => { e.preventDefault(); alert('Merci ! Votre code promo arrive par email (démo).'); }}>
            <input type="email" required placeholder="votre@email.com" />
            <button className="btn btn-neon">Je m&apos;inscris</button>
          </form>
        </div>
      </section>

      <footer id="footer">
        <div className="wrap">
          <div className="fgrid">
            <div>
              <Logo size={32} />
              <p style={{ color: 'var(--dim)', marginTop: 14, fontSize: 14, maxWidth: 280, lineHeight: 1.6 }}>
                Boutique CBD premium. Produits légaux issus du chanvre, moins de 0,3% THC. Réservé aux +18 ans.
              </p>
            </div>
            <div><h4>Boutique</h4>
              <a href="#boutique" onClick={e => { e.preventDefault(); goCat('fleurs'); }}>Fleurs CBD</a>
              <a href="#boutique" onClick={e => { e.preventDefault(); goCat('resine'); }}>Résine &amp; Hash</a>
              <a href="#boutique" onClick={e => { e.preventDefault(); goCat('vapes'); }}>Vapes</a>
              <a href="#boutique" onClick={e => { e.preventDefault(); goCat('huiles'); }}>Huiles</a>
            </div>
            <div><h4>Aide</h4><a href="#">Livraison</a><a href="#">Paiement</a><a href="#">Contact</a><a href="#">FAQ</a></div>
            <div><h4>Légal</h4><a href="#">CGV</a><a href="#">Mentions légales</a><a href="#">Confidentialité</a><a href="#">+18 ans</a></div>
          </div>
          <div className="fbottom">
            <span>© 2026 dan. Tous droits réservés.</span>
            <span>Le CBD ne se substitue pas à un traitement médical.</span>
          </div>
        </div>
      </footer>

      {cartOpen && (
        <>
          <div className="overlay" onClick={() => setCartOpen(false)} />
          <aside className="drawer">
            <div className="dhead"><strong style={{ fontSize: 18 }}>Panier ({count})</strong><button className="icon-btn" onClick={() => setCartOpen(false)}>✕</button></div>
            <div className="ditems">
              {items.length === 0 ? (
                <p style={{ color: 'var(--dim)', padding: '40px 0', textAlign: 'center' }}>Votre panier est vide.</p>
              ) : (
                items.map(({ p, qty }) => (
                  <div className="ditem" key={p.id}>
                    <img src={p.image} alt="" />
                    <div><div className="di-name">{p.name}</div><div className="di-price">{p.price.toFixed(2)}€ {p.unit || ''}</div></div>
                    <div className="qty">
                      <button onClick={() => setQty(p.id, qty - 1)}>−</button>
                      <span>{qty}</span>
                      <button onClick={() => setQty(p.id, qty + 1)}>+</button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="dfoot">
              <div className="dtotal"><span>Total</span><span className="neon">{total.toFixed(2)}€</span></div>
              <button className="btn btn-neon wa-btn" style={{ width: '100%' }} disabled={!count} onClick={checkout}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.039zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413z"/></svg>
                Commander sur WhatsApp
              </button>
              <p className="wa-note">Vous serez redirigé vers WhatsApp pour finaliser votre commande avec un conseiller.</p>
            </div>
          </aside>
        </>
      )}

      {toast && <div className="toast">{toast}</div>}

      <Chatbot />
    </>
  );
}
