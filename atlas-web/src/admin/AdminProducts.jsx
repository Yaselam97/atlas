import { useState, useRef } from 'react'
import { useProducts } from '../store/productsStore.js'
import { ProductThumb } from '../components/ProductCard.jsx'
import { CategoryChips } from '../components/AtlasUI.jsx'
import { compressImage } from '../utils/image.js'

const MAX_IMAGES = 10
const KINDS = ['spray', 'cream', 'serum', 'candle', 'towel', 'diffuser', 'tee', 'dress', 'sweater']

export default function AdminProducts() {
  const { products } = useProducts()
  const [editing, setEditing] = useState(null)
  const [filter, setFilter] = useState('all')
  const filtered = products.filter(p => filter === 'all' || p.cat === filter)

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div className="atlas-eyebrow" style={{ marginBottom: 8 }}>
          <span className="atlas-mono-num" style={{ color: 'var(--atlas-gold)', marginRight: 10 }}>03</span>
          {products.length} références actives
        </div>
        <div className="atlas-display" style={{ fontSize: 38, lineHeight: 1 }}>Produits</div>
      </div>

      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 20, flexWrap: 'wrap', gap: 12,
      }}>
        <CategoryChips active={filter} onChange={setFilter} />
        <button onClick={() => setEditing('new')} className="atlas-btn atlas-btn-primary" style={{ padding: '9px 16px' }}>
          <svg width="11" height="11" viewBox="0 0 12 12"><path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          Nouveau produit
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
        {filtered.map(p => (
          <AdminProductCard key={p.id} product={p} onEdit={() => setEditing(p)} />
        ))}
      </div>

      {editing && (
        <ProductFormModal
          product={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  )
}

function AdminProductCard({ product, onEdit }) {
  const photoCount = product.images?.length || 0
  return (
    <div className="atlas-card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ position: 'relative' }}>
        <ProductThumb product={product} variant="wide" />
        {photoCount > 0 && (
          <span style={{
            position: 'absolute', top: 8, right: 8, zIndex: 5,
            background: 'rgba(0,0,0,0.65)', color: '#fff',
            padding: '3px 8px', borderRadius: 999,
            fontSize: 10, fontWeight: 600,
            display: 'inline-flex', alignItems: 'center', gap: 4,
          }}>
            <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
              <rect x="1" y="2" width="10" height="8" rx="1" stroke="currentColor" strokeWidth="1"/>
              <circle cx="4" cy="5" r="1" fill="currentColor"/>
              <path d="M2 9l3-3 2 2 3-3 1 1" stroke="currentColor" strokeWidth="1" fill="none"/>
            </svg>
            {photoCount}
          </span>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div className="atlas-eyebrow" style={{ fontSize: 9 }}>{({ beauty: 'Beauté', home: 'Maison', fashion: 'Mode' })[product.cat]}</div>
        <span style={{
          fontSize: 9, padding: '2px 8px', borderRadius: 999,
          background: product.stock > 10 ? 'var(--atlas-positive-tint)' : product.stock > 0 ? 'var(--atlas-warm-tint)' : '#E5E7EB',
          color: product.stock > 10 ? 'var(--atlas-positive)' : product.stock > 0 ? 'var(--atlas-warm)' : '#374151',
          fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
        }}>{product.stock > 0 ? `${product.stock} en stock` : 'Rupture'}</span>
      </div>
      <div>
        <div className="atlas-display" style={{ fontSize: 17, lineHeight: 1.2 }}>{product.name.fr}</div>
        <div style={{ fontSize: 12, color: 'var(--atlas-muted)', marginTop: 3 }}>{product.desc.fr}</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 6 }}>
        <div className="atlas-display atlas-mono-num" style={{ fontSize: 22 }}>€{product.price.toFixed(2)}</div>
        <button onClick={onEdit} className="atlas-btn" style={{ padding: '6px 10px', fontSize: 11 }}>Éditer</button>
      </div>
    </div>
  )
}

// ── Image uploader ────────────────────────────────────────────────────────
function ImageUploader({ images, onChange }) {
  const inputRef = useRef(null)
  const [busy, setBusy] = useState(false)
  const remaining = MAX_IMAGES - images.length

  const handleFiles = async (fileList) => {
    if (!fileList || fileList.length === 0) return
    const files = Array.from(fileList).slice(0, remaining)
    setBusy(true)
    try {
      const compressed = await Promise.all(files.map(f => compressImage(f)))
      onChange([...images, ...compressed])
    } catch (e) {
      alert('Erreur lors du chargement de l\'image')
      console.error(e)
    }
    setBusy(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  const removeAt = (i) => {
    const next = images.slice()
    next.splice(i, 1)
    onChange(next)
  }

  const moveToFirst = (i) => {
    if (i === 0) return
    const next = images.slice()
    const [moved] = next.splice(i, 1)
    next.unshift(moved)
    onChange(next)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
        <div className="atlas-eyebrow" style={{ fontSize: 9 }}>
          Photos ({images.length}/{MAX_IMAGES})
        </div>
        <span style={{ fontSize: 10, color: 'var(--atlas-muted)' }}>
          la 1ère est la photo de couverture
        </span>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8,
      }}>
        {images.map((src, i) => (
          <div key={i} style={{
            position: 'relative', aspectRatio: '1',
            borderRadius: 'var(--atlas-r-s)', overflow: 'hidden',
            border: i === 0 ? '2px solid var(--atlas-gold)' : '1px solid var(--atlas-line)',
            background: '#fff',
          }}>
            <img src={src} alt={`#${i+1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {i === 0 && (
              <span style={{
                position: 'absolute', top: 4, left: 4,
                background: 'var(--atlas-gold)', color: '#fff',
                padding: '2px 6px', borderRadius: 4,
                fontSize: 8, fontWeight: 700, letterSpacing: '0.06em',
              }}>COVER</span>
            )}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              display: 'flex', justifyContent: 'space-between',
              background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.6))',
              padding: 4,
            }}>
              {i !== 0 && (
                <button
                  type="button" onClick={() => moveToFirst(i)} title="Mettre en couverture"
                  style={iconBtn}
                >★</button>
              )}
              <button
                type="button" onClick={() => removeAt(i)} title="Supprimer"
                style={{ ...iconBtn, marginLeft: 'auto' }}
              >×</button>
            </div>
          </div>
        ))}

        {remaining > 0 && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            style={{
              aspectRatio: '1',
              border: '2px dashed var(--atlas-line-m)',
              borderRadius: 'var(--atlas-r-s)',
              background: 'transparent', cursor: 'pointer',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 4,
              color: 'var(--atlas-muted)',
              fontFamily: 'var(--atlas-ui)', fontSize: 10,
            }}
          >
            {busy ? (
              <span>…</span>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <span>Ajouter</span>
                <span style={{ fontSize: 8 }}>({remaining} restant{remaining > 1 ? 's' : ''})</span>
              </>
            )}
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  )
}

const iconBtn = {
  width: 22, height: 22, border: 'none',
  background: 'rgba(255,255,255,0.9)',
  borderRadius: 4, fontSize: 12, cursor: 'pointer',
  color: 'var(--atlas-ink)', fontWeight: 600,
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
}

// ── Form modal ────────────────────────────────────────────────────────────
function ProductFormModal({ product, onClose }) {
  const { add, update, remove } = useProducts()
  const isNew = !product
  const [form, setForm] = useState(() => ({
    nameFr: product?.name.fr || '',
    nameAr: product?.name.ar || '',
    brand: product?.brand || '',
    cat: product?.cat || 'beauty',
    kind: product?.kind || 'spray',
    descFr: product?.desc.fr || '',
    price: product?.price || 0,
    stock: product?.stock || 0,
    images: product?.images || [],
  }))
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const save = () => {
    const payload = {
      brand: form.brand, cat: form.cat, kind: form.kind,
      price: Number(form.price) || 0, stock: Number(form.stock) || 0,
      images: form.images,
      name: { fr: form.nameFr, it: form.nameFr, en: form.nameFr, es: form.nameFr, ar: form.nameAr || form.nameFr },
      desc: { fr: form.descFr, it: form.descFr, en: form.descFr, es: form.descFr, ar: form.descFr },
    }
    try {
      if (isNew) add(payload); else update(product.id, payload)
      onClose()
    } catch (e) {
      // localStorage quota exceeded
      alert('Trop d\'images stockées. Supprime quelques photos d\'autres produits.')
    }
  }

  const doRemove = () => {
    if (window.confirm('Supprimer ce produit ?')) { remove(product.id); onClose() }
  }

  const previewProduct = {
    id: 'preview', cat: form.cat, kind: form.kind,
    brand: form.brand || 'MARQUE',
    images: form.images,
    name: { fr: form.nameFr || 'Nom du produit' },
    desc: { fr: form.descFr || 'Description' },
    price: Number(form.price) || 0, stock: Number(form.stock) || 0,
  }

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(26,23,20,0.55)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: 'min(960px, 95vw)', maxHeight: '92vh', overflow: 'auto',
        background: 'var(--atlas-bg)', borderRadius: 'var(--atlas-r-l)',
        boxShadow: '0 40px 80px -40px rgba(26,23,20,0.4)',
        animation: 'atlas-scale-in 260ms cubic-bezier(.2,.7,.2,1)',
        display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px',
      }}>
        <div style={{ padding: '28px 32px 32px', borderRight: '1px solid var(--atlas-line)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
            <div>
              <div className="atlas-eyebrow" style={{ marginBottom: 6 }}>{isNew ? 'Nouveau produit' : 'Modifier'}</div>
              <div className="atlas-display" style={{ fontSize: 26 }}>{form.nameFr || (isNew ? 'Sans titre' : '—')}</div>
            </div>
            <button onClick={onClose} className="atlas-btn atlas-btn-ghost" style={{ padding: 8 }}>
              <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* IMAGES */}
            <ImageUploader images={form.images} onChange={(imgs) => set('images', imgs)} />

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
              <Field label="Nom (FR)">
                <input value={form.nameFr} onChange={(e) => set('nameFr', e.target.value)} className="atlas-input" placeholder="Crème hydratante visage" />
              </Field>
              <Field label="Marque">
                <input value={form.brand} onChange={(e) => set('brand', e.target.value.toUpperCase())} className="atlas-input" placeholder="NUXE" />
              </Field>
            </div>
            <Field label="Nom (العربية)">
              <input value={form.nameAr} onChange={(e) => set('nameAr', e.target.value)} className="atlas-input" placeholder="كريم مرطب للوجه" dir="rtl" style={{ fontFamily: 'var(--atlas-arabic)' }} />
            </Field>
            <Field label="Description">
              <textarea rows={2} value={form.descFr} onChange={(e) => set('descFr', e.target.value)} className="atlas-input atlas-textarea" placeholder="Hydratation 24h · 200ml" />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12 }}>
              <Field label="Catégorie">
                <select value={form.cat} onChange={(e) => set('cat', e.target.value)} className="atlas-input">
                  <option value="beauty">Beauté</option>
                  <option value="home">Maison</option>
                  <option value="fashion">Mode</option>
                </select>
              </Field>
              <Field label="Type visuel">
                <select value={form.kind} onChange={(e) => set('kind', e.target.value)} className="atlas-input">
                  {KINDS.map(k => <option key={k} value={k}>{k}</option>)}
                </select>
              </Field>
              <Field label="Prix €">
                <input type="number" step="0.5" value={form.price} onChange={(e) => set('price', e.target.value)} className="atlas-input" />
              </Field>
              <Field label="Stock">
                <input type="number" value={form.stock} onChange={(e) => set('stock', e.target.value)} className="atlas-input" />
              </Field>
            </div>

            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', paddingTop: 12, borderTop: '1px solid var(--atlas-line)', marginTop: 8 }}>
              {!isNew && <button onClick={doRemove} className="atlas-btn" style={{ color: '#7C2D12', borderColor: '#FFEDD5', padding: '10px 14px' }}>Supprimer</button>}
              <button onClick={onClose} className="atlas-btn" style={{ padding: '10px 14px' }}>Annuler</button>
              <button onClick={save} className="atlas-btn atlas-btn-primary" style={{ padding: '10px 18px' }}>{isNew ? 'Créer le produit' : 'Enregistrer'}</button>
            </div>
          </div>
        </div>

        <div style={{ padding: '28px 24px', background: 'var(--atlas-surface)' }}>
          <div className="atlas-eyebrow" style={{ marginBottom: 14 }}>Aperçu boutique</div>
          <div className="atlas-card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <ProductThumb product={previewProduct} variant="wide" />
            <div className="atlas-eyebrow" style={{ fontSize: 9 }}>{previewProduct.brand}</div>
            <div className="atlas-display" style={{ fontSize: 16, lineHeight: 1.2 }}>{previewProduct.name.fr}</div>
            <div style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{previewProduct.desc.fr}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
              <div className="atlas-display atlas-mono-num" style={{ fontSize: 20 }}>€{previewProduct.price.toFixed(2)}</div>
              <span style={{ fontSize: 10, color: 'var(--atlas-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {previewProduct.stock > 0 ? `${previewProduct.stock} en stock` : 'Rupture'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <div className="atlas-eyebrow" style={{ marginBottom: 6, fontSize: 9 }}>{label}</div>
      {children}
    </div>
  )
}