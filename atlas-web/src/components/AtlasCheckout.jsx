import { useState, useEffect } from 'react';
import { ATLAS_I18N, ATLAS_PRODUCTS, ATLAS_WHATSAPP, nextCycles, formatCycleDate } from '../data';
import { AtlasWordmark, ProductThumb } from './AtlasShop';
import { PulseDot } from './AtlasMotion';

// atlas-checkout.jsx — Checkout and Success screens for the Atlas prototype.


// ── Checkout i18n (additional strings) ─────────────────────────────────────
// Keep only what's needed for the checkout flow — leans on ATLAS_I18N for the rest.
const CHECKOUT_T = {
  fr: { back:'Retour', heading:'Votre commande', summary:'R\u00e9capitulatif', nameF:'Nom complet', phoneF:'T\u00e9l\u00e9phone', cityF:'Ville', addrF:'Adresse', payF:'Paiement', cycleF:'Date d\u2019exp\u00e9dition', noteF:'Note', confirmBtn:'Confirmer la commande', deliveryF:'Livraison incluse · prochain cycle', ok:'Commande confirm\u00e9e', okSub:'Nous vous &eacute;crivons sur WhatsApp d\u00e8s l\u2019exp\u00e9dition.', orderNo:'Commande', continue:'Continuer mes achats', shippedOn:'Exp\u00e9dition pr\u00e9vue le' },
  it: { back:'Indietro', heading:'Il tuo ordine', summary:'Riepilogo', nameF:'Nome completo', phoneF:'Telefono', cityF:'Citt\u00e0', addrF:'Indirizzo', payF:'Pagamento', cycleF:'Data di spedizione', noteF:'Note', confirmBtn:'Conferma l\u2019ordine', deliveryF:'Spedizione inclusa · prossimo ciclo', ok:'Ordine confermato', okSub:'Ti scriviamo su WhatsApp alla partenza.', orderNo:'Ordine', continue:'Continua gli acquisti', shippedOn:'Spedizione prevista il' },
  en: { back:'Back', heading:'Your order', summary:'Summary', nameF:'Full name', phoneF:'Phone', cityF:'City', addrF:'Address', payF:'Payment', cycleF:'Shipment date', noteF:'Note', confirmBtn:'Confirm order', deliveryF:'Shipping included · next cycle', ok:'Order confirmed', okSub:'We\u2019ll text you on WhatsApp when it ships.', orderNo:'Order', continue:'Continue shopping', shippedOn:'Ships on' },
  es: { back:'Atr\u00e1s', heading:'Tu pedido', summary:'Resumen', nameF:'Nombre completo', phoneF:'Tel\u00e9fono', cityF:'Ciudad', addrF:'Direcci\u00f3n', payF:'Pago', cycleF:'Fecha de env\u00edo', noteF:'Nota', confirmBtn:'Confirmar pedido', deliveryF:'Env\u00edo incluido · pr\u00f3ximo ciclo', ok:'Pedido confirmado', okSub:'Te escribimos por WhatsApp en cuanto salga.', orderNo:'Pedido', continue:'Seguir comprando', shippedOn:'Sale el' },
  ar: { back:'\u0631\u062c\u0648\u0639', heading:'\u0637\u0644\u0628\u0643', summary:'\u0627\u0644\u0645\u0644\u062e\u0635', nameF:'\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644', phoneF:'\u0627\u0644\u0647\u0627\u062a\u0641', cityF:'\u0627\u0644\u0645\u062f\u064a\u0646\u0629', addrF:'\u0627\u0644\u0639\u0646\u0648\u0627\u0646', payF:'\u0627\u0644\u062f\u0641\u0639', cycleF:'\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0634\u062d\u0646', noteF:'\u0645\u0644\u0627\u062d\u0638\u0629', confirmBtn:'\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0637\u0644\u0628', deliveryF:'\u0627\u0644\u0634\u062d\u0646 \u0645\u0634\u0645\u0648\u0644 \u00b7 \u0627\u0644\u062f\u0648\u0631\u0629 \u0627\u0644\u0642\u0627\u062f\u0645\u0629', ok:'\u062a\u0645 \u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0637\u0644\u0628', okSub:'\u0633\u0646\u0631\u0627\u0633\u0644\u0643 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628 \u0639\u0646\u062f \u0627\u0644\u0634\u062d\u0646.', orderNo:'\u0637\u0644\u0628', continue:'\u0645\u062a\u0627\u0628\u0639\u0629 \u0627\u0644\u062a\u0633\u0648\u0642', shippedOn:'\u064a\u0646\u0637\u0644\u0642 \u064a\u0648\u0645' },
};

const PAYMENTS = [
  { id: 'cashplus',  label: 'CashPlus',       glyph: 'CP' },
  { id: 'wafacash',  label: 'Wafacash',       glyph: 'WC' },
  { id: 'virement',  label: 'Virement',       glyph: '⇆' },
  { id: 'paypal',    label: 'PayPal',         glyph: 'PP' },
  { id: 'card',      label: 'Carte',          glyph: '◧' },
];

// ── CheckoutScreen ──────────────────────────────────────────────────────────
function CheckoutScreen({ lang, cart, onBack, onSuccess, variant }) {
  const T = ATLAS_I18N[lang];
  const C = CHECKOUT_T[lang] || CHECKOUT_T.fr;
  const isRtl = lang === 'ar';
  const [form, setForm] = useState({ name:'', phone:'', city:'', address:'', pay:'cashplus', cycle:'cycle1', note:'' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const cycles = nextCycles();
  const productsById = ATLAS_PRODUCTS.reduce((m, p) => (m[p.id] = p, m), {});

  const submit = () => {
    // Basic validation
    if (!form.name || !form.phone || !form.city) {
      const fields = `${C.nameF}, ${C.phoneF}, ${C.cityF}`;
      alert('* ' + fields);
      return;
    }
    onSuccess({ ...form, items: cart.items, total: cart.total(), cycle: cycles[form.cycle === 'cycle2' ? 1 : 0] });
  };

  const desktop = variant === 'desktop';

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="atlas-scroll"
      style={{
        height: '100%', overflowY: 'auto',
        background: 'var(--atlas-bg)',
      }}
    >
      {/* header */}
      <div style={{
        padding: desktop ? '18px 48px' : '50px 16px 12px',
        borderBottom: '1px solid var(--atlas-line)',
        background: 'var(--atlas-bg)',
        display: 'flex', alignItems: 'center', justifyContent: desktop ? 'flex-start' : 'center', gap: 16,
        position: 'relative',
      }}>
        <button onClick={onBack} className="atlas-btn atlas-btn-ghost" style={{
          padding: '6px 10px', fontSize: 12,
          position: desktop ? 'static' : 'absolute', left: 12, top: '50%',
          transform: desktop ? 'none' : 'translateY(15%)',
        }}>
          <svg width="12" height="12" viewBox="0 0 12 12"><path d="M7.5 2L3.5 6l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
          {C.back}
        </button>
        {!desktop && <AtlasWordmark size={16} />}
        {desktop && <AtlasWordmark size={20} />}
        <div style={{ flex: desktop ? 1 : 'unset' }}/>
      </div>

      <div style={{
        maxWidth: desktop ? 1000 : 'auto',
        margin: '0 auto',
        padding: desktop ? '40px 48px 64px' : '20px 16px 100px',
        display: desktop ? 'grid' : 'flex',
        flexDirection: 'column',
        gridTemplateColumns: desktop ? '1fr 380px' : undefined,
        gap: desktop ? 40 : 18,
      }}>
        {/* left/main column */}
        <div style={{ order: desktop ? 1 : 2 }}>
          <div className="atlas-eyebrow" style={{ marginBottom: 10 }}>01 · {C.heading}</div>
          <div className="atlas-display" style={{ fontSize: desktop ? 36 : 24, marginBottom: desktop ? 28 : 18, letterSpacing: '-0.01em' }}>
            {C.heading}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Field label={C.nameF + ' *'}>
              <input value={form.name} onChange={e => set('name', e.target.value)} className="atlas-input"/>
            </Field>
            <Field label={C.phoneF + ' *'}>
              <input value={form.phone} onChange={e => set('phone', e.target.value)} className="atlas-input" placeholder="+212 6XX XXXXXX"/>
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: desktop ? '1fr 1fr' : '1fr 1fr', gap: 12 }}>
              <Field label={C.cityF + ' *'}>
                <input value={form.city} onChange={e => set('city', e.target.value)} className="atlas-input"/>
              </Field>
              <Field label={C.addrF}>
                <input value={form.address} onChange={e => set('address', e.target.value)} className="atlas-input"/>
              </Field>
            </div>

            <Field label={C.cycleF}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {cycles.map((c, i) => {
                  const id = 'cycle' + (i + 1);
                  const active = form.cycle === id;
                  return (
                    <button key={id} type="button" onClick={() => set('cycle', id)} style={{
                      border: '1px solid ' + (active ? 'var(--atlas-ink)' : 'var(--atlas-line-m)'),
                      background: active ? 'var(--atlas-paper)' : 'transparent',
                      borderRadius: 'var(--atlas-r-s)', padding: '10px 12px', textAlign: 'left',
                      cursor: 'pointer', fontFamily: 'var(--atlas-ui)',
                      display: 'flex', flexDirection: 'column', gap: 4,
                      position: 'relative',
                    }}>
                      <span style={{ fontSize: 11, color: 'var(--atlas-muted)', letterSpacing: '0.04em' }}>
                        {formatCycleDate(c.date, lang)}
                      </span>
                      <span className="atlas-display" style={{ fontSize: 16 }}>
                        <span className="atlas-mono-num">{c.days}</span>
                        <span style={{ fontSize: 12, color: 'var(--atlas-muted)', marginLeft: 3 }}>{T.days}</span>
                      </span>
                      {active && <span style={{ position: 'absolute', top: 6, right: 6, width: 6, height: 6, borderRadius: 3, background: 'var(--atlas-gold)' }}/>}
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label={C.payF}>
              <div style={{ display: 'grid', gridTemplateColumns: desktop ? 'repeat(5,1fr)' : 'repeat(3,1fr)', gap: 6 }}>
                {PAYMENTS.map(p => {
                  const active = form.pay === p.id;
                  return (
                    <button key={p.id} type="button" onClick={() => set('pay', p.id)} style={{
                      border: '1px solid ' + (active ? 'var(--atlas-ink)' : 'var(--atlas-line-m)'),
                      background: active ? 'var(--atlas-paper)' : 'transparent',
                      borderRadius: 'var(--atlas-r-s)', padding: '8px 6px',
                      cursor: 'pointer', fontFamily: 'var(--atlas-ui)',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                      fontSize: 10, color: active ? 'var(--atlas-ink)' : 'var(--atlas-ink-soft)',
                    }}>
                      <span className="atlas-display" style={{ fontSize: 14, color: active ? 'var(--atlas-gold)' : 'var(--atlas-muted)' }}>{p.glyph}</span>
                      <span>{p.label}</span>
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label={C.noteF}>
              <textarea rows={2} value={form.note} onChange={e => set('note', e.target.value)} className="atlas-input atlas-textarea"/>
            </Field>
          </div>
        </div>

        {/* right/summary column */}
        <div style={{ order: desktop ? 2 : 1, position: desktop ? 'sticky' : 'static', top: 20, height: 'fit-content' }}>
          <div className="atlas-surface-card">
            <div className="atlas-eyebrow" style={{ marginBottom: 12 }}>{C.summary}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
              {cart.items.map(it => {
                const p = productsById[it.id];
                if (!p) return null;
                return (
                  <div key={it.id} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div style={{ width: 42, height: 42, flexShrink: 0 }}>
                      <ProductThumb product={p} variant="small"/>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="atlas-display" style={{ fontSize: 13, lineHeight: 1.2 }}>{p.name[lang] || p.name.fr}</div>
                      <div style={{ display: 'flex', gap: 8, marginTop: 2, fontSize: 11, color: 'var(--atlas-muted)' }}>
                        <button onClick={() => cart.setQty(it.id, it.qty - 1)} style={qbtn}>−</button>
                        <span style={{ minWidth: 16, textAlign: 'center', color: 'var(--atlas-ink)' }} className="atlas-mono-num">{it.qty}</span>
                        <button onClick={() => cart.setQty(it.id, it.qty + 1)} style={qbtn}>+</button>
                        <span style={{ marginLeft: 'auto', color: 'var(--atlas-ink)', fontWeight: 500 }} className="atlas-mono-num">€{(it.price * it.qty).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ height: 1, background: 'var(--atlas-line)', margin: '12px 0' }}/>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{C.deliveryF}</span>
              <span className="atlas-display atlas-mono-num" style={{ fontSize: 22 }}>€{cart.total().toFixed(2)}</span>
            </div>
            <button className="atlas-btn atlas-btn-primary" style={{ width: '100%', marginTop: 14, padding: '13px 16px', fontSize: 14 }} onClick={submit}>
              {C.confirmBtn}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8m-3-3l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const qbtn = {
  border: '1px solid var(--atlas-line)', background: 'transparent',
  borderRadius: 4, width: 20, height: 20, cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--atlas-ink-soft)', fontSize: 12,
};

function Field({ label, children }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--atlas-muted)', marginBottom: 6, letterSpacing: '0.04em' }}>{label}</div>
      {children}
    </div>
  );
}

// ── SuccessScreen ───────────────────────────────────────────────────────────
function SuccessScreen({ lang, order, onBack, onTrack, variant }) {
  const T = ATLAS_I18N[lang];
  const C = CHECKOUT_T[lang] || CHECKOUT_T.fr;
  const desktop = variant === 'desktop';
  const productsById = ATLAS_PRODUCTS.reduce((m, p) => (m[p.id] = p, m), {});
  const orderId = React.useMemo(() => 'AT-' + Math.random().toString(36).slice(2, 7).toUpperCase(), []);

  return (
    <div className="atlas-scroll" dir={lang === 'ar' ? 'rtl' : 'ltr'} style={{
      height: '100%', overflowY: 'auto',
      background: 'var(--atlas-bg)',
      position: 'relative',
    }}>
      {/* confetti */}
      <ConfettiBurst />

      <div style={{
        maxWidth: desktop ? 720 : 'auto',
        margin: '0 auto',
        padding: desktop ? '64px 48px 80px' : '64px 24px 80px',
        textAlign: 'center',
        position: 'relative', zIndex: 2,
      }}>
        {/* circle with check */}
        <div style={{
          width: 96, height: 96, borderRadius: 48,
          margin: '0 auto 28px',
          background: 'var(--atlas-gold-tint)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'atlas-scale-in 500ms cubic-bezier(.2,.7,.2,1)',
          position: 'relative',
        }}>
          <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
            <path d="M10 24 L21 35 L40 14"
              stroke="var(--atlas-gold-deep)" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round" fill="none"
              style={{
                strokeDasharray: 60,
                animation: 'atlas-check-draw 700ms cubic-bezier(.2,.7,.2,1) 400ms backwards',
              }}/>
          </svg>
        </div>

        <div className="atlas-eyebrow" style={{ marginBottom: 14 }}>
          {C.orderNo} <span className="atlas-mono-num" style={{ color: 'var(--atlas-ink)' }}>{orderId}</span>
        </div>
        <div className="atlas-display" style={{ fontSize: desktop ? 56 : 36, lineHeight: 1.05, marginBottom: 14, letterSpacing: '-0.015em' }}>
          {C.ok}
        </div>
        <div style={{ fontSize: desktop ? 16 : 14, color: 'var(--atlas-ink-soft)', marginBottom: 36, maxWidth: 460, marginInline: 'auto', lineHeight: 1.6 }} dangerouslySetInnerHTML={{__html: C.okSub}}/>

        {/* shipping callout */}
        {order && order.cycle && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 14,
            padding: '14px 22px',
            background: 'var(--atlas-paper)',
            border: '1px solid var(--atlas-gold-line)',
            borderRadius: 'var(--atlas-r-pill)',
            marginBottom: 40,
          }}>
            <PulseDot/>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 10, color: 'var(--atlas-muted)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>{C.shippedOn}</div>
              <div className="atlas-display" style={{ fontSize: 18, color: 'var(--atlas-ink)' }}>
                {formatCycleDate(order.cycle.date, lang)} · <span className="atlas-mono-num">{order.cycle.days}</span><span style={{ fontSize: 13, color: 'var(--atlas-muted)' }}>{T.days}</span>
              </div>
            </div>
          </div>
        )}

        {/* summary */}
        {order && order.items && order.items.length > 0 && (
          <div className="atlas-surface-card" style={{ textAlign: 'left', maxWidth: 460, margin: '0 auto 28px' }}>
            <div className="atlas-eyebrow" style={{ marginBottom: 12 }}>{C.summary}</div>
            {order.items.map(it => {
              const p = productsById[it.id];
              if (!p) return null;
              return (
                <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, color: 'var(--atlas-ink-soft)' }}>
                  <span>{p.name[lang] || p.name.fr} <span style={{ color: 'var(--atlas-muted)' }}>× {it.qty}</span></span>
                  <span className="atlas-mono-num" style={{ color: 'var(--atlas-ink)' }}>€{(it.price * it.qty).toFixed(2)}</span>
                </div>
              );
            })}
            <div style={{ height: 1, background: 'var(--atlas-line)', margin: '10px 0' }}/>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{T.total}</span>
              <span className="atlas-display atlas-mono-num" style={{ fontSize: 20 }}>€{(order.total || 0).toFixed(2)}</span>
            </div>
          </div>
        )}

        <button className="atlas-btn atlas-btn-primary" style={{ padding: '12px 28px' }} onClick={onBack}>
          {C.continue}
        </button>
        {onTrack && (
          <button className="atlas-btn" style={{ padding: '12px 22px', marginLeft: 10 }} onClick={onTrack}>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3"/><path d="M7 3.5V7l2.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
            Suivre ma commande
          </button>
        )}
      </div>
    </div>
  );
}

// ── ConfettiBurst ──────────────────────────────────────────────────────────
function ConfettiBurst() {
  const pieces = React.useMemo(() => Array.from({ length: 18 }, (_, i) => {
    const colors = ['var(--atlas-gold)', 'var(--atlas-gold-deep)', 'var(--atlas-warm)', 'var(--atlas-positive)'];
    return {
      left: 10 + Math.random() * 80,
      delay: Math.random() * 400,
      cx: (Math.random() - 0.5) * 200 + 'px',
      cr: (Math.random() - 0.5) * 720 + 'deg',
      color: colors[Math.floor(Math.random() * colors.length)],
      w: 4 + Math.random() * 6,
      h: 8 + Math.random() * 10,
    };
  }), []);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {pieces.map((p, i) => (
        <div key={i} style={{
          position: 'absolute',
          top: 30, left: p.left + '%',
          width: p.w, height: p.h,
          background: p.color,
          opacity: 0,
          animation: `atlas-confetti-fall 2.4s cubic-bezier(.2,.5,.4,1) ${p.delay}ms forwards`,
          '--cx': p.cx, '--cr': p.cr,
        }}/>
      ))}
    </div>
  );
}


export { CheckoutScreen, SuccessScreen };
