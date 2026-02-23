import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import PostDetailPage from './pages/PostDetailPage'
import CreatePostPage from './pages/CreatePostPage'
import EditPostPage from './pages/EditPostPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<HomePage />} />
                    {/* Statik rotalar dinamik rotalardan ÖNCE gelmeli */}
                    <Route path="posts/new" element={<CreatePostPage />} />
                    <Route path="posts/:id" element={<PostDetailPage />} />
                    <Route path="posts/:id/edit" element={<EditPostPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
