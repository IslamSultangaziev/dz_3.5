import { Routes, Route } from 'react-router-dom'
import { Layout } from './components'
import PostsPage from './pages/PostsPage/PostsPage'
import PostPage from './pages/PostPage/PostPage'
import SearchPage from './pages/SearchPage/SearchPage'
import CacheInfoPage from './pages/CacheInfoPage/CacheInfoPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<PostsPage />} />
        <Route path="posts/:id" element={<PostPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="about" element={<CacheInfoPage />} />
      </Route>
    </Routes>
  )
}

export default App