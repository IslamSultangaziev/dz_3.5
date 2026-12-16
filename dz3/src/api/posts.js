const BASE = 'https://dummyjson.com'

export const fetchPosts = async () => {
  console.log('🌐 NETWORK: GET /posts?limit=20')
  const res = await fetch(`${BASE}/posts?limit=20`)
  if (!res.ok) throw new Error('Не удалось загрузить посты')
  return res.json()
}

export const fetchPost = async (id) => {
  console.log(`🌐 NETWORK: GET /posts/${id}`)
  const res = await fetch(`${BASE}/posts/${id}`)
  if (!res.ok) throw new Error(`Пост #${id} не найден`)
  return res.json()
}

export const searchPosts = async (query) => {
  console.log(`🌐 NETWORK: GET /posts/search?q=${query}`)
  const res = await fetch(
    `${BASE}/posts/search?q=${encodeURIComponent(query)}`,
  )
  if (!res.ok) throw new Error('Ошибка поиска')
  return res.json()
}