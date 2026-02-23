import { Link } from 'react-router-dom'

export default function NotFoundPage() {
    return (
        <div className="flex flex-col items-center justify-center py-28 gap-6 text-center animate-fade-in">
            {/* Animasyonlu bulut */}
            <div className="animate-float text-8xl select-none">☁️</div>

            <div className="glass-panel px-8 py-6 max-w-sm">
                <p className="text-7xl font-black bg-gradient-to-r from-pink-400 to-violet-500
                      bg-clip-text text-transparent select-none leading-none">
                    404
                </p>
                <h1 className="text-xl font-bold text-slate-700 mt-3">Sayfa bulunamadı</h1>
                <p className="text-sm text-slate-400 mt-1">Bu sayfa kayboldu... ya da hiç var olmadı.</p>
            </div>

            <Link to="/" className="btn-gradient px-6 py-3">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round"
                        d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
                </svg>
                Ana Sayfaya Dön
            </Link>
        </div>
    )
}
