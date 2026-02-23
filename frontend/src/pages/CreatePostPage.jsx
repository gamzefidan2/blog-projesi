import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { createPost } from '../services/api'

const INIT = { title: '', summary: '', content: '' }

export default function CreatePostPage() {
    const navigate = useNavigate()
    const [form, setForm] = useState(INIT)
    const [errors, setErrors] = useState({})
    const [submitting, setSubmitting] = useState(false)
    const [apiError, setApiError] = useState(null)

    const validate = () => {
        const e = {}
        if (!form.title.trim()) e.title = 'Başlık zorunludur.'
        if (!form.summary.trim()) e.summary = 'Özet zorunludur.'
        if (!form.content.trim()) e.content = 'İçerik zorunludur.'
        return e
    }

    const handleChange = ({ target: { name, value } }) => {
        setForm(p => ({ ...p, [name]: value }))
        if (errors[name]) setErrors(p => ({ ...p, [name]: undefined }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length > 0) { setErrors(errs); return }
        try {
            setSubmitting(true); setApiError(null)
            const created = await createPost(form)
            navigate(`/posts/${created.id}`, { replace: true })
        } catch (err) { setApiError(err.message) }
        finally { setSubmitting(false) }
    }

    return (
        <div className="max-w-2xl mx-auto animate-fade-in">
            <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-slate-400
                              hover:text-violet-500 transition-colors mb-6">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                </svg>
                Geri
            </Link>

            <div className="glass-panel overflow-hidden">
                {/* Gradient üst şerit */}
                <div className="h-2" style={{ background: 'linear-gradient(90deg, #a78bfa, #ec4899)' }} />

                <div className="px-6 py-5 border-b border-white/50">
                    <h1 className="text-xl font-bold text-slate-800">✨ Yeni Yazı Ekle</h1>
                    <p className="text-sm text-slate-400 mt-0.5">Fikirlerini dünyayla paylaş!</p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="px-6 py-6 flex flex-col gap-5">
                    {apiError && (
                        <div className="p-3.5 rounded-xl bg-red-50/80 border border-red-200 text-red-500 text-sm">
                            {apiError}
                        </div>
                    )}

                    <div>
                        <label htmlFor="title" className="glass-label">Başlık *</label>
                        <input
                            id="title" name="title" type="text"
                            value={form.title} onChange={handleChange}
                            placeholder="Harika bir başlık..."
                            className={`glass-input ${errors.title ? 'border-red-300 focus:ring-red-300/40' : ''}`}
                        />
                        {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
                    </div>

                    <div>
                        <label htmlFor="summary" className="glass-label">Özet *</label>
                        <textarea
                            id="summary" name="summary" rows={3}
                            value={form.summary} onChange={handleChange}
                            placeholder="Merak uyandıran kısa bir özet..."
                            className={`glass-input resize-none ${errors.summary ? 'border-red-300 focus:ring-red-300/40' : ''}`}
                        />
                        {errors.summary && <p className="text-red-400 text-xs mt-1">{errors.summary}</p>}
                    </div>

                    <div>
                        <label htmlFor="content" className="glass-label">İçerik *</label>
                        <textarea
                            id="content" name="content" rows={10}
                            value={form.content} onChange={handleChange}
                            placeholder="Değerli içeriğin buraya..."
                            className={`glass-input resize-y min-h-[180px] ${errors.content ? 'border-red-300 focus:ring-red-300/40' : ''}`}
                        />
                        {errors.content && <p className="text-red-400 text-xs mt-1">{errors.content}</p>}
                        <p className="text-xs text-slate-400 mt-1">{form.content.length} karakter</p>
                    </div>

                    <div className="flex items-center gap-3 pt-2 border-t border-white/50">
                        <button type="submit" disabled={submitting} className="btn-gradient">
                            {submitting
                                ? <div className="w-4 h-4 rounded-full border-2 border-white/50 border-t-transparent animate-spin" />
                                : '✨'
                            }
                            {submitting ? 'Yayınlanıyor...' : 'Yayınla'}
                        </button>
                        <Link to="/" className="btn-glass">İptal</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
