import { useState, useEffect, useMemo, useRef } from 'react';
import { ATLAS_I18N, ATLAS_PRODUCTS, formatCycleDate } from '../data';
import { AtlasWordmark, ProductThumb, CartButton } from './AtlasShop';
import { PulseDot, StaggerList } from './AtlasMotion';

// atlas-screens.jsx — ProductDetail, CartDrawer, OrderTracking.
// Loaded after atlas-shop.jsx and atlas-data.jsx.


// ── Product Detail ──────────────────────────────────────────────────────────
function ProductDetail({ product, lang, cart, variant, onBack, onOpen }) {
  const T = ATLAS_I18N[lang];
  const isRtl = lang === 'ar';
  const desktop = variant === 'desktop';
  const [qty, setQty] = useState(1);
  const [variant_, setVariant] = useState('default');
  const [added, setAdded] = useState(false);

  if (!product) return null;
  const inCart = cart.items.find(i => i.id === product.id);
  const name = product.name[lang] || product.name.fr;
  const desc = product.desc[lang] || product.desc.fr;
  const related = ATLAS_PRODUCTS.filter(p => p.cat === product.cat && p.id !== product.id).slice(0, 3);

  const variantsByCat = {
    beauty:  [{ id: 'def', label: '200ml' }, { id: 'lg', label: '400ml' }],
    home:    [{ id: 'def', label: 'Unité' }, { id: 'set', label: 'Lot de 2' }],
    fashion: [{ id: 's', label: 'S' }, { id: 'm', label: 'M' }, { id: 'l', label: 'L' }, { id: 'xl', label: 'XL' }],
  };
  const variants = variantsByCat[product.cat];

  const add = () => {
    for (let k = 0; k < qty; k++) cart.add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div
      data-atlas-frame
      dir={isRtl ? 'rtl' : 'ltr'}
      className="atlas-scroll"
      style={{
        height: '100%', overflowY: 'auto',
        background: 'var(--atlas-bg)',
        fontFamily: isRtl ? 'var(--atlas-arabic)' : 'var(--atlas-ui)',
      }}
    >
      {/* header */}
      <div style={{
        padding: desktop ? '18px 48px' : '50px 16px 12px',
        borderBottom: '1px solid var(--atlas-line)',
        background: 'var(--atlas-bg)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <button onClick={onBack} className="atlas-btn atlas-btn-ghost" style={{ padding: '6px 10px', fontSize: 12 }}>
          <svg width="12" height="12" viewBox="0 0 12 12"><path d="M7.5 2L3.5 6l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
          {desktop ? 'Retour à la boutique' : 'Retour'}
        </button>
        {desktop && <AtlasWordmark size={20} />}
        <CartButton count={cart.count()} size={desktop ? 'md' : 'sm'} onClick={() => window.dispatchEvent(new CustomEvent('atlas-open-cart'))}/>
      </div>

      <div style={{
        maxWidth: desktop ? 1100 : 'auto',
        margin: '0 auto',
        padding: desktop ? '40px 48px 64px' : '20px 16px 100px',
        display: desktop ? 'grid' : 'flex',
        flexDirection: 'column',
        gridTemplateColumns: desktop ? '1fr 1fr' : undefined,
        gap: desktop ? 56 : 22,
      }}>
        {/* Gallery */}
        <div>
          <div style={{ position: 'relative' }}>
            <div style={{ borderRadius: 'var(--atlas-r-l)', overflow: 'hidden', position: 'relative' }}>
              <ProductThumb product={product} variant="wide"/>
            </div>
            <div style={{
              position: 'absolute', top: 14, left: 14,
              padding: '4px 10px', borderRadius: 999,
              background: 'rgba(247,242,232,0.85)',
              backdropFilter: 'blur(6px)',
              fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'var(--atlas-gold-deep)',
              fontWeight: 600,
            }}>{product.brand} · EU</div>
          </div>
          {/* mini thumbs */}
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{
                width: 56, height: 56, borderRadius: 'var(--atlas-r-s)', overflow: 'hidden',
                border: i === 0 ? '1px solid var(--atlas-ink)' : '1px solid var(--atlas-line)',
                opacity: i === 0 ? 1 : 0.6,
                cursor: 'pointer',
              }}>
                <ProductThumb product={product} variant="small"/>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="atlas-eyebrow" style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ color: 'var(--atlas-gold)' }}>{({ beauty:'Beauté', home:'Maison', fashion:'Mode' })[product.cat]}</span>
            <span style={{ width: 4, height: 4, borderRadius: 2, background: 'var(--atlas-gold-line)' }}/>
            <span>{product.brand}</span>
          </div>
          <div className="atlas-display" style={{ fontSize: desktop ? 42 : 28, lineHeight: 1.12, letterSpacing: '-0.015em', marginBottom: 18 }}>
            {name}
          </div>
          <div style={{ fontSize: desktop ? 16 : 14, color: 'var(--atlas-ink-soft)', lineHeight: 1.55, marginBottom: 28 }}>
            {desc} — produit authentique sourcé en Europe, livré au Maroc au prochain cycle.
          </div>

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 28 }}>
            <div className="atlas-display atlas-mono-num" style={{ fontSize: desktop ? 42 : 32 }}>€{product.price.toFixed(2)}</div>
            <div style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>livraison incluse</div>
          </div>

          {/* Variants */}
          {variants && (
            <div style={{ marginBottom: 22 }}>
              <div className="atlas-eyebrow" style={{ marginBottom: 10 }}>Format</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {variants.map(v => (
                  <button key={v.id}
                    onClick={() => setVariant(v.id)}
                    className={'atlas-chip' + (variant_ === v.id ? ' active' : '')}>{v.label}</button>
                ))}
              </div>
            </div>
          )}

          {/* Qty + add */}
          <div style={{ display: 'flex', gap: 12, alignItems: 'stretch', marginBottom: 28 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              border: '1px solid var(--atlas-line-m)',
              borderRadius: 'var(--atlas-r-s)',
              padding: '4px 6px',
            }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} style={iconBtn}>−</button>
              <span style={{ minWidth: 26, textAlign: 'center', fontWeight: 500 }} className="atlas-mono-num">{qty}</span>
              <button onClick={() => setQty(q => Math.min(99, q + 1))} style={iconBtn}>+</button>
            </div>
            <button
              className="atlas-btn atlas-btn-primary"
              style={{ flex: 1, padding: '14px 22px', fontSize: 14, position: 'relative', overflow: 'hidden' }}
              onClick={add}
              disabled={product.stock === 0}
            >
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                opacity: added ? 0 : 1, transition: 'opacity 200ms',
              }}>
                <svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                Ajouter au panier — €{(product.price * qty).toFixed(2)}
              </span>
              {added && (
                <span style={{
                  position: 'absolute', inset: 0, display: 'flex',
                  alignItems: 'center', justifyContent: 'center', gap: 8,
                  color: 'var(--atlas-gold-tint)',
                  animation: 'atlas-fade-up 250ms ease',
                }}>
                  <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 7l4 4 6-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                  Ajouté · {inCart ? inCart.qty : qty} {inCart && inCart.qty > 1 ? 'unités' : 'unité'}
                </span>
              )}
            </button>
          </div>

          {/* Service facts */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16,
            paddingTop: 24, borderTop: '1px solid var(--atlas-line)',
          }}>
            <Fact icon="🇪🇺" label="Origine" value="Sourcé en France"/>
            <Fact icon="📦" label="Prochain départ" value="5 juin · 10 j"/>
            <Fact icon="↩︎" label="Retour" value="Échange sous 15 jours"/>
            <Fact icon="✉" label="Question" value="WhatsApp 7j/7"/>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && desktop && (
        <div style={{
          maxWidth: 1100, margin: '0 auto', padding: '36px 48px 64px',
          borderTop: '1px solid var(--atlas-gold-line)',
        }}>
          <div className="atlas-eyebrow" style={{ marginBottom: 18 }}>Aussi dans la même catégorie</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
            {related.map(p => (
              <div key={p.id} onClick={() => onOpen && onOpen(p.id)} style={{ cursor: 'pointer' }}>
                <ProductCard product={p} lang={lang} cart={cart} variant="desktop" index={0}/>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const iconBtn = {
  width: 32, height: 32, border: 'none', background: 'transparent',
  borderRadius: 6, fontSize: 18, color: 'var(--atlas-ink)', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
};

function Fact({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <div style={{
        width: 28, height: 28, borderRadius: 14,
        background: 'var(--atlas-gold-tint)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, flexShrink: 0,
      }}>{icon}</div>
      <div style={{ minWidth: 0 }}>
        <div className="atlas-eyebrow" style={{ fontSize: 9, marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 13, color: 'var(--atlas-ink)' }}>{value}</div>
      </div>
    </div>
  );
}

// ── Cart Drawer ────────────────────────────────────────────────────────────
// Sliding panel inside a frame. Opens via `atlas-open-cart` event;
// FrameController listens for it and toggles `cartOpen`.
function CartDrawer({ open, onClose, cart, lang, onCheckout, variant }) {
  const T = ATLAS_I18N[lang];
  const desktop = variant === 'desktop';
  const productsById = ATLAS_PRODUCTS.reduce((m, p) => (m[p.id] = p, m), {});

  return (
    <>
      {/* scrim */}
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0,
        background: 'rgba(26,23,20,0.45)',
        backdropFilter: 'blur(4px)',
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity 300ms ease',
        zIndex: 80,
      }}/>

      {/* drawer */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0,
        width: desktop ? 420 : '88%',
        maxWidth: '90%',
        right: open ? 0 : (desktop ? -440 : '-92%'),
        background: 'var(--atlas-bg)',
        borderLeft: '1px solid var(--atlas-line)',
        boxShadow: '-30px 0 60px -20px rgba(26,23,20,0.25)',
        transition: 'right 380ms cubic-bezier(.2,.7,.2,1)',
        zIndex: 90,
        display: 'flex', flexDirection: 'column',
        fontFamily: 'var(--atlas-ui)',
      }}>
        {/* header */}
        <div style={{
          padding: desktop ? '20px 24px 18px' : '52px 18px 14px',
          borderBottom: '1px solid var(--atlas-line)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <div className="atlas-eyebrow" style={{ marginBottom: 4 }}>Votre panier</div>
            <div className="atlas-display" style={{ fontSize: desktop ? 22 : 18 }}>
              {cart.count()} {cart.count() === 1 ? T.item : T.items}
            </div>
          </div>
          <button onClick={onClose} className="atlas-btn atlas-btn-ghost" style={{ padding: 8 }}>
            <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
        </div>

        {/* items */}
        <div className="atlas-scroll" style={{ flex: 1, overflowY: 'auto', padding: '16px 18px' }}>
          {cart.items.length === 0 && (
            <div style={{
              padding: '64px 20px', textAlign: 'center',
              color: 'var(--atlas-muted)', fontSize: 13,
            }}>
              <div style={{ fontSize: 32, opacity: 0.4, marginBottom: 12 }}>○</div>
              {T.cartEmpty}
            </div>
          )}
          {cart.items.map((it, i) => {
            const p = productsById[it.id];
            if (!p) return null;
            return (
              <div key={it.id} className="atlas-anim-fade-up" style={{
                display: 'flex', gap: 12, padding: '12px 0',
                borderBottom: i === cart.items.length - 1 ? 'none' : '1px solid var(--atlas-line)',
                animationDelay: `${i * 40}ms`,
              }}>
                <div style={{ width: 64, height: 64, flexShrink: 0 }}>
                  <ProductThumb product={p} variant="small"/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="atlas-eyebrow" style={{ fontSize: 9 }}>{p.brand}</div>
                  <div className="atlas-display" style={{ fontSize: 14, lineHeight: 1.25, margin: '2px 0' }}>
                    {p.name[lang] || p.name.fr}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                    <div className="atlas-qty" style={{ padding: 2 }}>
                      <button onClick={() => cart.setQty(it.id, it.qty - 1)}>−</button>
                      <span className="atlas-qty-val">{it.qty}</span>
                      <button onClick={() => cart.setQty(it.id, it.qty + 1)}>+</button>
                    </div>
                    <div className="atlas-display atlas-mono-num" style={{ fontSize: 16 }}>€{(p.price * it.qty).toFixed(2)}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* footer */}
        {cart.count() > 0 && (
          <div style={{
            padding: '18px 22px 24px',
            borderTop: '1px solid var(--atlas-gold-line)',
            background: 'var(--atlas-surface)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
              <span style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{T.deliveryIncl}</span>
              <span className="atlas-display atlas-mono-num" style={{ fontSize: 24 }}>€{cart.total().toFixed(2)}</span>
            </div>
            <button className="atlas-btn atlas-btn-primary"
              style={{ width: '100%', padding: '13px 18px', fontSize: 14 }}
              onClick={onCheckout}>
              {T.proceed} →
            </button>
            <button className="atlas-btn atlas-btn-ghost"
              style={{ width: '100%', padding: '8px 16px', marginTop: 6, fontSize: 12 }}
              onClick={onClose}>
              Continuer mes achats
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ── Order Tracking ─────────────────────────────────────────────────────────
const TRACKING_STAGES = [
  { id: 'pending',   label: 'Reçue',     desc: 'Votre commande a été reçue',                date: '24 mai · 14:32' },
  { id: 'paid',      label: 'Payée',     desc: 'Paiement confirmé',                          date: '24 mai · 17:08' },
  { id: 'shipped',   label: 'Expédiée',  desc: 'En route depuis l\u2019Europe',              date: '5 juin · estimée' },
  { id: 'delivered', label: 'Livrée',    desc: 'Remise à votre adresse',                     date: '12 juin · estimée' },
];

function TrackingScreen({ lang, variant, onBack, order }) {
  const desktop = variant === 'desktop';
  const isRtl = lang === 'ar';
  const [step, setStep] = useState(1); // 0..3 — animate fill

  // Simulate progress fill on mount
  useEffect(() => {
    const id = setTimeout(() => setStep(2), 800);
    return () => clearTimeout(id);
  }, []);

  const ordId = (order && order.id) || 'AT-9F3K2';
  const productsById = ATLAS_PRODUCTS.reduce((m, p) => (m[p.id] = p, m), {});
  const items = (order && order.items && order.items.length) ? order.items
                : [{ id: 'p1', qty: 1, price: 9 }, { id: 'p2', qty: 2, price: 7 }];
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="atlas-scroll"
      style={{
        height: '100%', overflowY: 'auto',
        background: 'var(--atlas-bg)',
        fontFamily: 'var(--atlas-ui)',
      }}
    >
      {/* header */}
      <div style={{
        padding: desktop ? '18px 48px' : '50px 16px 12px',
        borderBottom: '1px solid var(--atlas-line)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <button onClick={onBack} className="atlas-btn atlas-btn-ghost" style={{ padding: '6px 10px', fontSize: 12 }}>
          <svg width="12" height="12" viewBox="0 0 12 12"><path d="M7.5 2L3.5 6l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
          Retour
        </button>
        <AtlasWordmark size={desktop ? 20 : 16} />
        <div style={{ width: 32 }}/>
      </div>

      <div style={{
        maxWidth: 720, margin: '0 auto',
        padding: desktop ? '40px 32px 64px' : '24px 16px 64px',
      }}>
        {/* head */}
        <div className="atlas-eyebrow" style={{ marginBottom: 8 }}>
          Commande <span className="atlas-mono-num" style={{ color: 'var(--atlas-ink)', marginLeft: 6 }}>{ordId}</span>
        </div>
        <div className="atlas-display" style={{ fontSize: desktop ? 44 : 30, lineHeight: 1.05, letterSpacing: '-0.015em', marginBottom: 6 }}>
          Suivi de votre commande
        </div>
        <div style={{ fontSize: 14, color: 'var(--atlas-muted)', marginBottom: 32 }}>
          Mis à jour le 26 mai · 14:08
        </div>

        {/* Timeline */}
        <div style={{
          background: 'var(--atlas-paper)',
          border: '1px solid var(--atlas-line)',
          borderRadius: 'var(--atlas-r-l)',
          padding: '28px 28px 24px',
          marginBottom: 28,
          position: 'relative',
        }}>
          {/* Vertical connecting line (background) */}
          <div style={{
            position: 'absolute',
            left: 41, top: 56, bottom: 40,
            width: 2, background: 'var(--atlas-line)',
            zIndex: 0,
          }}/>
          {/* Filled line up to current step */}
          <div style={{
            position: 'absolute',
            left: 41, top: 56,
            height: `calc((100% - 96px) * ${step / (TRACKING_STAGES.length - 1)})`,
            width: 2,
            background: 'var(--atlas-gold)',
            transition: 'height 1500ms cubic-bezier(.4,.0,.2,1)',
            zIndex: 1,
          }}/>

          {TRACKING_STAGES.map((stage, i) => {
            const done    = i <  step;
            const current = i === step;
            return (
              <div key={stage.id} style={{
                display: 'flex', gap: 18, alignItems: 'flex-start',
                padding: i === 0 ? '0 0 18px' : i === TRACKING_STAGES.length - 1 ? '18px 0 0' : '18px 0',
                position: 'relative', zIndex: 2,
              }}>
                {/* node */}
                <div style={{
                  width: 26, height: 26, borderRadius: 13,
                  background: done || current ? 'var(--atlas-gold)' : 'var(--atlas-paper)',
                  border: '2px solid ' + ((done || current) ? 'var(--atlas-gold)' : 'var(--atlas-line-m)'),
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#F7F2E8',
                  flexShrink: 0,
                  transition: 'all 400ms ease',
                  position: 'relative',
                }}>
                  {done && <svg width="12" height="12" viewBox="0 0 14 14"><path d="M3 7l3 3 5-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>}
                  {current && <PulseDot color="#F7F2E8" size={6}/>}
                </div>
                <div style={{ flex: 1, paddingTop: 2 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                    <div className="atlas-display" style={{ fontSize: 18, color: (done || current) ? 'var(--atlas-ink)' : 'var(--atlas-muted)' }}>
                      {stage.label}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--atlas-muted)', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
                      {stage.date}
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: (done || current) ? 'var(--atlas-ink-soft)' : 'var(--atlas-muted)', marginTop: 3 }}>
                    {stage.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Items + total */}
        <div className="atlas-surface-card" style={{ marginBottom: 18 }}>
          <div className="atlas-eyebrow" style={{ marginBottom: 12 }}>Articles</div>
          {items.map(it => {
            const p = productsById[it.id];
            if (!p) return null;
            return (
              <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13 }}>
                <span style={{ color: 'var(--atlas-ink-soft)' }}>{p.name[lang] || p.name.fr} <span style={{ color: 'var(--atlas-muted)' }}>× {it.qty}</span></span>
                <span className="atlas-mono-num" style={{ color: 'var(--atlas-ink)' }}>€{(p.price * it.qty).toFixed(2)}</span>
              </div>
            );
          })}
          <div style={{ height: 1, background: 'var(--atlas-line)', margin: '10px 0' }}/>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>Total · livraison incluse</span>
            <span className="atlas-display atlas-mono-num" style={{ fontSize: 22 }}>€{total.toFixed(2)}</span>
          </div>
        </div>

        {/* Contact */}
        <div style={{
          display: 'flex', gap: 10, alignItems: 'center',
          padding: '16px 20px',
          background: 'var(--atlas-paper)',
          border: '1px solid var(--atlas-gold-line)',
          borderRadius: 'var(--atlas-r-l)',
        }}>
          <div style={{ flex: 1 }}>
            <div className="atlas-display" style={{ fontSize: 15 }}>Une question sur cette commande ?</div>
            <div style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>Nous répondons sous quelques heures sur WhatsApp.</div>
          </div>
          <button className="atlas-btn atlas-btn-gold" style={{ padding: '10px 16px' }}>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1C4.13 1 1 4.13 1 8c0 1.42.42 2.74 1.13 3.85L1 15l3.3-1.07C5.39 14.6 6.66 15 8 15c3.87 0 7-3.13 7-7s-3.13-7-7-7zm3.84 9.16c-.16.45-.92.86-1.29.91-.33.05-.74.07-1.2-.08-.28-.09-.63-.21-1.09-.41-1.92-.83-3.18-2.76-3.27-2.89-.1-.13-.78-1.04-.78-1.99 0-.95.5-1.41.68-1.6.18-.2.39-.25.52-.25.13 0 .26 0 .37.01.12 0 .28-.05.44.34.16.39.55 1.36.6 1.46.05.1.08.22.02.34-.06.13-.09.21-.18.32-.09.11-.19.25-.27.33-.09.08-.18.18-.08.36.1.18.46.76.99 1.23.68.6 1.26.79 1.44.88.18.09.29.08.39-.05.1-.13.45-.53.57-.7.12-.18.24-.15.41-.09.17.07 1.07.51 1.26.6.18.09.31.13.36.21.04.07.04.45-.12.89z"/></svg>
            WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}


export { ProductDetail, CartDrawer };
