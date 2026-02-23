import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getPostById, deletePost } from '../services/api'

export default function PostDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [deleting, setDeleting] = useState(false)

    useEffect(() => {
        const fetch_ = async () => {
            try {
                setLoading(true); setError(null)
                setPost(await getPostById(id))
            } catch (err) { setError(err.message) }
            finally { setLoading(false) }
        }
        fetch_()
    }, [id])

    const handleDelete = async () => {
        if (!window.confirm(`"${post.title}" silinsin mi?`)) return
        try {
            setDeleting(true)
            await deletePost(id)
            navigate('/', { replace: true })
        } catch (err) { alert(err.message); setDeleting(false) }
    }

    if (loading) return (
        <div className="flex items-center justify-center py-32">
            <div className="w-10 h-10 rounded-full border-4 border-violet-300 border-t-violet-600 animate-spin" />
        </div>
    )

    if (error) return (
        <div className="flex flex-col items-center justify-center py-32 gap-4">
            <p className="text-red-500">{error}</p>
            <Link to="/" className="btn-glass">Ana Sayfaya Dön</Link>
        </div>
    )

    if (!post) return null

    const date = post.created_at
        ? new Date(post.created_at).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })
        : ''

    return (
        <div className="max-w-2xl mx-auto animate-fade-in">
            <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-slate-400
                              hover:text-violet-500 transition-colors mb-6 group">
                <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                </svg>
                Tüm Yazılar
            </Link>

            <article className="glass-panel overflow-hidden">
                {/* Gradient üst şerit */}
                <div className="h-2 w-full" style={{ background: 'linear-gradient(90deg, #ec4899, #8b5cf6, #06b6d4)' }} />

                {/* Başlık */}
                <div className="px-7 pt-7 pb-5 border-b border-white/50">
                    <time className="text-xs text-slate-400 font-medium">{date}</time>
                    <h1 className="text-2xl font-bold text-slate-800 mt-2 leading-snug">{post.title}</h1>
                    <p className="text-slate-500 text-sm mt-3 leading-relaxed italic">{post.summary}</p>
                </div>

                {/* İçerik */}
                <div className="px-7 py-6">
                    <div className="text-slate-700 leading-loose whitespace-pre-wrap font-sans text-base">
                        {post.content}
                    </div>
                </div>

                {/* Aksiyon */}
                <div className="px-7 py-4 border-t border-white/50 bg-white/30 flex items-center gap-3">
                    <Link to={`/posts/${id}/edit`} className="btn-glass">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z" />
                        </svg>
                        Düzenle
                    </Link>
                    <button onClick={handleDelete} disabled={deleting} className="btn-glass-danger">
                        {deleting
                            ? <div className="w-4 h-4 rounded-full border-2 border-red-300 border-t-transparent animate-spin" />
                            : <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                            </svg>
                        }
                        {deleting ? 'Siliniyor...' : 'Sil'}
                    </button>
                </div>
            </article>
        </div>
    )
}
