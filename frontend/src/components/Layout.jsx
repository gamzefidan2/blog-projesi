import { Outlet, NavLink, Link } from 'react-router-dom'

export default function Layout() {
    return (
        <div className="min-h-screen flex flex-col">
            {/* ─── Navbar (Glassmorphism) ──────────────────────────────── */}
            <header className="sticky top-0 z-50 bg-white/40 backdrop-blur-xl border-b border-white/50 shadow-glass">
                <nav className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center shadow-md"
                            style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)' }}>
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                            </svg>
                        </div>
                        <span className="font-bold text-slate-700 text-base tracking-tight">
                            Vibe<span className="bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">Blog</span>
                        </span>
                    </Link>

                    {/* Sağ */}
                    <div className="flex items-center gap-4">
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors ${isActive
                                    ? 'text-violet-600 font-semibold'
                                    : 'text-slate-500 hover:text-slate-700'
                                }`
                            }
                        >
                            Yazılar
                        </NavLink>
                        <Link to="/posts/new" className="btn-gradient">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Yeni Yazı
                        </Link>
                    </div>
                </nav>
            </header>

            {/* ─── İçerik ─────────────────────────────────────────────── */}
            <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-10">
                <Outlet />
            </main>

            {/* ─── Footer ─────────────────────────────────────────────── */}
            <footer className="py-5 mt-auto text-center bg-white/20 backdrop-blur border-t border-white/40">
                <span className="text-sm text-slate-400">
                    ✨ VibeBlog — React · Node.js · SQLite
                </span>
            </footer>
        </div>
    )
}
