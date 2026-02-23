import { Link } from 'react-router-dom'

// Her kartın üst şeridine göre sırayla farklı renk verilir
const STRIP_CLASSES = ['strip-mint', 'strip-violet', 'strip-rose']
const GLOW_HOVERS = [
    'hover:shadow-glow-mint',
    'hover:shadow-glow-violet',
    'hover:shadow-glow-rose',
]

export default function PostCard({ post, onDelete, colorIndex = 0 }) {
    const strip = STRIP_CLASSES[colorIndex % 3]
    const glow = GLOW_HOVERS[colorIndex % 3]

    const formattedDate = post.created_at
        ? new Date(post.created_at).toLocaleDateString('tr-TR', {
            year: 'numeric', month: 'long', day: 'numeric',
        })
        : ''

    const summary =
        post.summary?.length > 120
            ? post.summary.slice(0, 117) + '...'
            : post.summary

    return (
        <article className={`glass-card flex flex-col h-full ${glow} hover:scale-105`}>
            {/* Renkli üst şerit */}
            <div className={`h-1.5 w-full ${strip} rounded-t-2xl`} />

            <div className="p-5 flex flex-col flex-1 gap-3">
                {/* Tarih */}
                <time className="text-xs text-slate-400 font-medium">{formattedDate}</time>

                {/* Başlık */}
                <Link to={`/posts/${post.id}`}>
                    <h2 className="font-bold text-slate-800 text-base leading-snug
                         hover:text-violet-600 transition-colors line-clamp-2">
                        {post.title}
                    </h2>
                </Link>

                {/* Özet */}
                <p className="text-sm text-slate-500 leading-relaxed flex-1">
                    {summary}
                </p>

                {/* Aksiyon */}
                <div className="flex items-center gap-2 pt-3 border-t border-white/60">
                    <Link to={`/posts/${post.id}`} className="btn-gradient text-xs py-1.5 px-3">
                        Oku →
                    </Link>
                    <Link to={`/posts/${post.id}/edit`} className="btn-glass text-xs py-1.5 px-3">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z" />
                        </svg>
                        Düzenle
                    </Link>
                    <button
                        onClick={() => onDelete(post.id, post.title)}
                        className="btn-glass-danger text-xs py-1.5 px-3 ml-auto"
                    >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                        </svg>
                        Sil
                    </button>
                </div>
            </div>
        </article>
    )
}
