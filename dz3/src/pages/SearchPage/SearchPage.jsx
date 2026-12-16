import { useSearchParams } from 'react-router-dom'
import { usePostsSearchQuery } from '../../hooks/usePosts'
import { PostCard, QueryDebug } from '../../components'
import styles from './SearchPage.module.css'

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''


  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    isStale,
    dataUpdatedAt,
  } = usePostsSearchQuery(query)

  const isEnabled = query.trim().length >= 2

  return (
    <>
      <h1 className={styles.title}>Поиск постов</h1>

      <input
        type="text"
        className={styles.input}
        placeholder="Введите минимум 2 символа для поиска..."
        value={query}
        onChange={(e) => {
          const v = e.target.value
          if (v) setSearchParams({ q: v }, { replace: true })
          else setSearchParams({}, { replace: true })
        }}
      />

      <QueryDebug
        queryKey={['posts', 'search', query.trim()]}
        dataUpdatedAt={dataUpdatedAt}
        isFetching={isFetching}
        isStale={isStale}
        isSuccess={!!data}
        isError={isError}
      />

      {!isEnabled && (
        <div className={styles.hint}>
          <b>enabled: false</b> — запрос не выполняется.
          <br />
          Введи <b>2+ символа</b>, чтобы запустить поиск.
        </div>
      )}

      {isEnabled && isLoading && (
        <div className={styles.loading}>
          <div className={styles.spinner} />
        </div>
      )}

      {isEnabled && isError && (
        <div className={styles.error}>{error.message}</div>
      )}

      {isEnabled && !isLoading && !isError && data && (
        <>
          {data.posts.length === 0 ? (
            <p className={styles.empty}>
              По запросу «{query}» ничего не найдено
            </p>
          ) : (
            <div className={styles.grid}>
              {data.posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  )
}