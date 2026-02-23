import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getPostById, updatePost } from '../services/api'

export default function EditPostPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [form, setForm] = useState({ title: '', summary: '', content: '' })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [apiError, setApiError] = useState(null)

    useEffect(() => {
        const load = async () => {
            try {
                const data = await getPostById(id)
                setForm({ title: data.title, summary: data.summary, content: data.content })
            } catch (err) { setApiError(err.message) }
            finally { setLoading(false) }
        }
        load()
    }, [id])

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
            await updatePost(id, form)
            navigate(`/posts/${id}`, { replace: true })
        } catch (err) { setApiError(err.message) }
        finally { setSubmitting(false) }
    }

    if (loading) return (
        <div className="flex items-center justify-center py-32">
            <div className="w-10 h-10 rounded-full border-4 border-violet-300 border-t-violet-600 animate-spin" />
        </div>
    )

    return (
        <div className="max-w-2xl mx-auto animate-fade-in">
            <Link to={`/posts/${id}`} className="inline-flex items-center gap-1.5 text-sm text-slate-400
                                           hover:text-violet-500 transition-colors mb-6">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                </svg>
                Geri
            </Link>

            <div className="glass-panel overflow-hidden">
                <div className="h-2" style={{ background: 'linear-gradient(90deg, #34d399, #a78bfa)' }} />

                <div className="px-6 py-5 border-b border-white/50">
                    <h1 className="text-xl font-bold text-slate-800">✏️ Yazıyı Düzenle</h1>
                    <p className="text-xs text-slate-400 mt-0.5">#{id} numaralı yazı</p>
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
                            className={`glass-input ${errors.title ? 'border-red-300 focus:ring-red-300/40' : ''}`}
                        />
                        {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
                    </div>

                    <div>
                        <label htmlFor="summary" className="glass-label">Özet *</label>
                        <textarea
                            id="summary" name="summary" rows={3}
                            value={form.summary} onChange={handleChange}
                            className={`glass-input resize-none ${errors.summary ? 'border-red-300 focus:ring-red-300/40' : ''}`}
                        />
                        {errors.summary && <p className="text-red-400 text-xs mt-1">{errors.summary}</p>}
                    </div>

                    <div>
                        <label htmlFor="content" className="glass-label">İçerik *</label>
                        <textarea
                            id="content" name="content" rows={10}
                            value={form.content} onChange={handleChange}
                            className={`glass-input resize-y min-h-[180px] ${errors.content ? 'border-red-300 focus:ring-red-300/40' : ''}`}
                        />
                        {errors.content && <p className="text-red-400 text-xs mt-1">{errors.content}</p>}
                        <p className="text-xs text-slate-400 mt-1">{form.content.length} karakter</p>
                    </div>

                    <div className="flex items-center gap-3 pt-2 border-t border-white/50">
                        <button type="submit" disabled={submitting} className="btn-gradient">
                            {submitting
                                ? <div className="w-4 h-4 rounded-full border-2 border-white/50 border-t-transparent animate-spin" />
                                : <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                            }
                            {submitting ? 'Kaydediliyor...' : 'Kaydet'}
                        </button>
                        <Link to={`/posts/${id}`} className="btn-glass">İptal</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
