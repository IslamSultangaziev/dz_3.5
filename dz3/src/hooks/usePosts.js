import { useQuery } from '@tanstack/react-query'
import { fetchPosts, fetchPost, searchPosts } from '../api/posts'

export const usePostsQuery = () => {
  return useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

export const usePostsSearchQuery = (query) => {
  const q = query.trim()
  return useQuery({
    queryKey: ['posts', 'search', q],
    queryFn: () => searchPosts(q),
    enabled: q.length >= 2,      
    staleTime: 30 * 1000,
    gcTime: 2 * 60 * 1000,
  })
}

export const usePostQuery = (id) => {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: () => fetchPost(id),
    enabled: Boolean(id),
    staleTime: 10 * 1000,
    gcTime: 5 * 60 * 1000,
  })
}