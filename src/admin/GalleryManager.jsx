import { useEffect, useMemo, useRef, useState } from 'react'
import { Camera, ImagePlus,  Pencil, Search, Trash2, X } from 'lucide-react'
import {
  galleryCategories, categoryLabel, formatDate,
  getGalleryImages, uploadGalleryImages, updateGalleryImage, deleteGalleryImage,
} from './adminApi'
import { Modal, PageHeader } from './AdminComponents'

const MAX_MB = 10
const hideBroken = e => { e.currentTarget.style.display = 'none' }
const titleFromFile = name => name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim()

function CategorySelect({ id, value, onChange }) {
  return (
    <select id={id} value={value} onChange={e => onChange(e.target.value)}>
      {galleryCategories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
    </select>
  )
}

function EditForm({ image, onSave, onCancel }) {
  const [form, setForm] = useState({ title: image.title, description: image.description, category: image.category })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const set = (key, value) => setForm(f => ({ ...f, [key]: value }))

  const submit = async e => {
    e.preventDefault()
    if (!form.title.trim()) return setError('Please enter a title')
    setSaving(true)
    try { await onSave(form) } catch { setError('Could not save. Please try again.'); setSaving(false) }
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="adm-field">
        <label htmlFor="edit-title">Title</label>
        <input id="edit-title" value={form.title} onChange={e => set('title', e.target.value)} />
      </div>
      <div className="adm-field">
        <label htmlFor="edit-category">Category</label>
        <CategorySelect id="edit-category" value={form.category} onChange={v => set('category', v)} />
      </div>
      
      {error && <p className="adm-error" role="alert">{error}</p>}
      <div className="adm-actions">
        <button type="submit" className="adm-btn adm-btn--primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
        <button type="button" className="adm-btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}

export default function GalleryManager() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [queue, setQueue] = useState([])      // photos chosen but not yet added
  const [problems, setProblems] = useState([]) // files that were rejected
  const [notice, setNotice] = useState('')
  const [uploading, setUploading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const fileInput = useRef(null)
  const nextKey = useRef(0)
  const queueRef = useRef([])

  useEffect(() => {
    let ignore = false
    getGalleryImages().then(list => { if (!ignore) { setImages(list); setLoading(false) } })
    return () => { ignore = true }
  }, [])

  // Release the temporary preview addresses when leaving the page
  useEffect(() => { queueRef.current = queue }, [queue])
  useEffect(() => () => queueRef.current.forEach(q => URL.revokeObjectURL(q.preview)), [])

  const addFiles = fileList => {
    const added = []
    const rejected = []
    Array.from(fileList).forEach(file => {
      if (!file.type.startsWith('image/')) rejected.push(`${file.name}: not an image file`)
      else if (file.size > MAX_MB * 1024 * 1024) rejected.push(`${file.name}: larger than ${MAX_MB} MB`)
      else added.push({ key: nextKey.current++, file, preview: URL.createObjectURL(file), title: titleFromFile(file.name), description: '', category: 'weddings' })
    })
    setProblems(rejected)
    setNotice('')
    if (added.length) setQueue(q => [...q, ...added])
  }

  const updateQueued = (key, patch) => setQueue(q => q.map(item => (item.key === key ? { ...item, ...patch } : item)))
  const removeQueued = item => { URL.revokeObjectURL(item.preview); setQueue(q => q.filter(x => x.key !== item.key)) }
  const clearQueue = () => { queue.forEach(item => URL.revokeObjectURL(item.preview)); setQueue([]) }

  const submitUploads = async () => {
    setUploading(true)
    try {
      const created = await uploadGalleryImages(queue)
      queue.forEach(item => URL.revokeObjectURL(item.preview))
      setImages(list => [...created, ...list])
      setQueue([])
      setNotice('Photo(s) added successfully.')
      } catch {
      setProblems(['Upload failed. Please try again.'])
    } finally {
      setUploading(false)
    }
  }

  const saveEdit = async changes => {
    const updated = await updateGalleryImage(editing.id, changes)
    setImages(list => list.map(img => (img.id === updated.id ? updated : img)))
    setEditing(null)
    setNotice('Photo details updated.')
  }

  const confirmDelete = async () => {
    await deleteGalleryImage(deleting.id)
    setImages(list => list.filter(img => img.id !== deleting.id))
    setDeleting(null)
    setNotice('Photo deleted.')
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return images.filter(img =>
      (filter === 'all' || img.category === filter) &&
      (!q || `${img.title} ${img.description}`.toLowerCase().includes(q))
    )
  }, [images, query, filter])

  const hasBlankTitle = queue.some(item => !item.title.trim())

  return (
    <>
      <PageHeader title="Gallery" subtitle="Upload and manage the event photos shown on your website." />

      {/* <div className="adm-demo-note adm-demo-note--box">
        <Info size={16} />
        <span><strong>Demo mode.</strong> Photos you add here are only previews kept in this browser tab, and they vanish when you refresh. Permanent storage will be added with the backend and Google Cloud Storage.</span>
      </div> */}

      {/* Upload */}
      <section className="adm-card" aria-labelledby="upload-title">
        <h2 id="upload-title" className="adm-card__title">Add photos</h2>
        <div className={`adm-drop ${dragging ? 'is-dragging' : ''}`}
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files) }}>
          <ImagePlus size={34} strokeWidth={1.4} aria-hidden="true" />
          <p>Drag photos here, or</p>
          <button type="button" className="adm-btn adm-btn--primary" onClick={() => fileInput.current.click()}>Choose photos</button>
          <small>JPG, PNG or WebP, up to {MAX_MB} MB each. You can pick several at once.</small>
          <input ref={fileInput} type="file" accept="image/*" multiple hidden
            onChange={e => { addFiles(e.target.files); e.target.value = '' }} />
        </div>

        {problems.length > 0 && (
          <ul className="adm-error adm-error--list" role="alert">{problems.map(p => <li key={p}>{p}</li>)}</ul>
        )}

        {queue.length > 0 && (
          <div className="adm-queue">
            <h3 className="adm-subtitle">Ready to add ({queue.length})</h3>
            <ul>
              {queue.map(item => (
                <li key={item.key} className="adm-queue__item">
                  <img src={item.preview} alt={`Preview of ${item.file.name}`} />
                  <div className="adm-queue__fields">
                    <div className="adm-field">
                      <label htmlFor={`title-${item.key}`}>Title</label>
                      <input id={`title-${item.key}`} value={item.title} onChange={e => updateQueued(item.key, { title: e.target.value })} />
                    </div>
                    <div className="adm-field">
                      <label htmlFor={`cat-${item.key}`}>Category</label>
                      <CategorySelect id={`cat-${item.key}`} value={item.category} onChange={v => updateQueued(item.key, { category: v })} />
                    </div>
                    <div className="adm-field adm-field--full">
                      <textarea id={`desc-${item.key}`} rows="2" value={item.description} onChange={e => updateQueued(item.key, { description: e.target.value })} />
                    </div>
                  </div>
                  <button type="button" className="adm-icon-btn adm-queue__remove" onClick={() => removeQueued(item)} aria-label={`Remove ${item.file.name}`}>
                    <X size={18} />
                  </button>
                </li>
              ))}
            </ul>
            {hasBlankTitle && <p className="adm-error">Every photo needs a title.</p>}
            <div className="adm-actions">
              <button type="button" className="adm-btn adm-btn--primary" onClick={submitUploads} disabled={uploading || hasBlankTitle}>
                {uploading ? 'Adding…' : `Add ${queue.length} photo${queue.length > 1 ? 's' : ''} to gallery`}
              </button>
              <button type="button" className="adm-btn" onClick={clearQueue} disabled={uploading}>Clear all</button>
            </div>
          </div>
        )}
      </section>

      <p className="adm-notice" role="status">{notice}</p>

      {/* Search and filter */}
      <div className="adm-toolbar adm-toolbar--gallery">
        <div className="adm-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" placeholder="Search photos" aria-label="Search photos" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <select aria-label="Filter by category" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All categories</option>
          {galleryCategories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <span className="adm-count">{visible.length} {visible.length === 1 ? 'photo' : 'photos'}</span>
      </div>

      {/* Grid */}
      {loading ? <p className="adm-loading" role="status">Loading photos…</p> : visible.length === 0 ? (
        <p className="adm-empty">No photos match your search.</p>
      ) : (
        <ul className="adm-photos">
          {visible.map(img => (
            <li key={img.id} className="adm-photo">
              <div className="adm-photo__img">
                <Camera size={30} strokeWidth={1.2} aria-hidden="true" />
                <img src={img.src} alt={img.title} loading="lazy" decoding="async" onError={hideBroken} />
                {img.demo && <span className="adm-photo__flag">Local preview</span>}
              </div>
              <div className="adm-photo__body">
                <h3>{img.title}</h3>
                <p className="adm-photo__meta">{categoryLabel(img.category)} · {formatDate(img.createdAt)}</p>
                {img.description && <p className="adm-photo__desc">{img.description}</p>}
                <div className="adm-photo__actions">
                  <button type="button" className="adm-btn adm-btn--small" onClick={() => setEditing(img)}><Pencil size={15} /> Edit</button>
                  <button type="button" className="adm-btn adm-btn--small adm-btn--danger" onClick={() => setDeleting(img)}><Trash2 size={15} /> Delete</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit photo details">
        {editing && <EditForm image={editing} onSave={saveEdit} onCancel={() => setEditing(null)} />}
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Delete this photo?" size="sm">
        {deleting && (
          <>
            <p>“{deleting.title}” will be removed from the gallery. This cannot be undone.</p>
            <div className="adm-actions">
              <button type="button" className="adm-btn adm-btn--danger-solid" onClick={confirmDelete}>Yes, delete</button>
              <button type="button" className="adm-btn" onClick={() => setDeleting(null)}>Keep it</button>
            </div>
          </>
        )}
      </Modal>
    </>
  )
}