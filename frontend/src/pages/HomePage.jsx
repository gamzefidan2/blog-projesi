import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getPosts, deletePost } from '../services/api'
import PostCard from '../components/PostCard'

export default function HomePage() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [deletingId, setDeletingId] = useState(null)

    const fetchPosts = useCallback(async () => {
        try {
            setLoading(true); setError(null)
            const data = await getPosts()
            setPosts(Array.isArray(data) ? data : [])
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => { fetchPosts() }, [fetchPosts])

    const handleDelete = async (id, title) => {
        if (!window.confirm(`"${title}" başlıklı yazıyı silmek istediğinize emin misiniz?`)) return
        try {
            setDeletingId(id)
            await deletePost(id)
            setPosts(prev => prev.filter(p => p.id !== id))
        } catch (err) {
            alert(`Silme hatası: ${err.message}`)
        } finally {
            setDeletingId(null)
        }
    }

    /* Loading */
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
                <div className="w-10 h-10 rounded-full border-4 border-violet-300 border-t-violet-600 animate-spin" />
                <p className="text-slate-500 text-sm font-medium">Yazılar yükleniyor...</p>
            </div>
        )
    }

    /* Error */
    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
                <p className="text-red-500 font-medium">{error}</p>
                <button onClick={fetchPosts} className="btn-glass">Tekrar Dene</button>
            </div>
        )
    }

    /* Empty */
    if (posts.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-28 gap-6 text-center animate-fade-in">
                {/* Animasyonlu roket */}
                <div className="animate-float text-7xl select-none">🚀</div>
                <div className="glass-panel px-8 py-6 max-w-sm">
                    <h2 className="font-bold text-slate-800 text-xl">Haydi, ilk sihrini paylaş!</h2>
                    <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                        Yazıların yok ama harika fikirler aklında vardır. Hemen başla!
                    </p>
                </div>
                <Link to="/posts/new" className="btn-gradient px-6 py-3 text-base">
                    ✨ İlk Yazını Ekle
                </Link>
            </div>
        )
    }

    return (
        <div className="animate-fade-in">
            {/* Başlık */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        Blog Yazıları
                        <span className="ml-2 text-lg bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
                            ✨
                        </span>
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">{posts.length} yazı mevcut</p>
                </div>
                <Link to="/posts/new" className="btn-gradient">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    Yeni Yazı
                </Link>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post, index) => (
                    <div
                        key={post.id}
                        className={`animate-slide-up transition-opacity duration-200 ${deletingId === post.id ? 'opacity-40 pointer-events-none' : ''
                            }`}
                        style={{ animationDelay: `${index * 60}ms` }}
                    >
                        <PostCard post={post} onDelete={handleDelete} colorIndex={index} />
                    </div>
                ))}
            </div>
        </div>
    )
}
