import { usePostsQuery } from '../../hooks/usePosts'
import { PostCard, QueryDebug } from '../../components'
import styles from './PostsPage.module.css'

export default function PostsPage() {
  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    isStale,
    dataUpdatedAt,
    refetch,
  } = usePostsQuery()

  return (
    <>
      <div className={styles.head}>
        <h1 className={styles.title}>Посты</h1>
        <button className={styles.refetchBtn} onClick={() => refetch()}>
          Refetch
        </button>
      </div>

      <p className={styles.hint}>
        staleTime: <b>5 минут</b> · gcTime: <b>10 минут</b> ·
        перейди на «О кэше» и обратно — новый запрос <b>не уйдёт</b>, пока
        данные свежие
      </p>

      <QueryDebug
        queryKey={['posts']}
        dataUpdatedAt={dataUpdatedAt}
        isFetching={isFetching}
        isStale={isStale}
        isSuccess={!!data}
        isError={isError}
      />

      {isLoading && (
        <div className={styles.loading}>
          <div className={styles.spinner} />
        </div>
      )}

      {isError && (
        <div className={styles.error}>
          ⚠️ {error.message}
          <br />
          <button className={styles.retryBtn} onClick={() => refetch()}>
            Попробовать ещё раз
          </button>
        </div>
      )}

      {!isLoading && !isError && data && data.posts.length === 0 && (
        <p className={styles.empty}>Постов нет</p>
      )}

      {!isLoading && !isError && data && data.posts.length > 0 && (
        <div className={styles.grid}>
          {data.posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </>
  )
}