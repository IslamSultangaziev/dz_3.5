import { useParams, useNavigate } from 'react-router-dom'
import { usePostQuery } from '../../hooks/usePosts'
import { QueryDebug } from '../../components'
import styles from './PostPage.module.css'

export default function PostPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const {
    data: post,
    isLoading,
    isError,
    error,
    isFetching,
    isStale,
    dataUpdatedAt,
  } = usePostQuery(id)

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    )
  }

  if (isError) {
    return (
      <div className={styles.error}>
         {error.message}
        <br />
        <button className={styles.back} onClick={() => navigate(-1)}>
          ← Назад
        </button>
      </div>
    )
  }

  return (
    <>
      <QueryDebug
        queryKey={['posts', Number(id)]}
        dataUpdatedAt={dataUpdatedAt}
        isFetching={isFetching}
        isStale={isStale}
        isSuccess={!!post}
        isError={isError}
      />

      <article className={styles.article}>
        <button className={styles.back} onClick={() => navigate(-1)}>
          ← Назад к списку
        </button>

        <h1 className={styles.title}>{post.title}</h1>

        {post.tags?.length > 0 && (
          <div className={styles.tags}>
            {post.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                #{tag}
              </span>
            ))}
          </div>
        )}

        <p className={styles.body}>{post.body}</p>

        <div className={styles.meta}>
          <span>👁 {post.views ?? 0} просмотров</span>
          <span>
            {' '}
            {typeof post.reactions === 'number'
              ? post.reactions
              : post.reactions?.likes ?? 0}{' '}
            реакций
          </span>
          <span>#{post.id}</span>
        </div>
      </article>
    </>
  )
}