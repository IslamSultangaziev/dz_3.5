import styles from './QueryDebug.module.css'

export function QueryDebug({
  queryKey,
  dataUpdatedAt,
  isFetching,
  isStale,
  isSuccess,
  isError,
}) {
  const time = dataUpdatedAt
    ? new Date(dataUpdatedAt).toLocaleTimeString('ru-RU')
    : '—'

  return (
    <div className={styles.debug}>
      <div className={styles.row}>
        <span className={styles.label}>queryKey</span>
        <code className={styles.code}>{JSON.stringify(queryKey)}</code>
      </div>

      <div className={styles.row}>
        <span className={styles.label}>Загружено</span>
        <span className={styles.time}>{time}</span>
      </div>

      <div className={styles.badges}>
        {isFetching && (
          <span className={`${styles.badge} ${styles.fetching}`}>
            fetch…
          </span>
        )}
        {isSuccess && !isStale && (
          <span className={`${styles.badge} ${styles.fresh}`}>fresh</span>
        )}
        {isSuccess && isStale && (
          <span className={`${styles.badge} ${styles.stale}`}>stale</span>
        )}
        {isError && (
          <span className={`${styles.badge} ${styles.error}`}>error</span>
        )}
      </div>
    </div>
  )
}