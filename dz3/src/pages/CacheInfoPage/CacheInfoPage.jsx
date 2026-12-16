import styles from './CacheInfoPage.module.css'

export default function CacheInfoPage() {
  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}> О кэше и настройках</h1>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>staleTime — «свежесть» данных</h2>
        <p className={styles.text}>
          Сколько времени данные считаются <b>свежими</b>. Пока свежие — React
          Query <b>не делает повторный запрос</b> при монтировании или возврате
          на страницу.
        </p>
        <code className={styles.code}>staleTime: 5 * 60 * 1000 // 5 минут</code>
        <p className={styles.text}>
          У нас: <b>список постов — 5 минут</b> (редко меняется),
          <b>детали поста — 10 секунд</b> (более динамичные).
        </p>
      </div>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>gcTime — время жизни кэша</h2>
        <p className={styles.text}>
          Сколько данные <b>лежат в памяти</b> после того, как компонент
          размонтировался (ушли со страницы). По истечении — кэш удаляется,
          следующий заход = новый запрос.
        </p>
        <code className={styles.code}>gcTime: 10 * 60 * 1000 // 10 минут</code>
        <p className={styles.text}>
          У нас: список — 10 минут, поиск — 2 минуты, детали — 5 минут.
        </p>
      </div>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>enabled — условный запуск</h2>
        <p className={styles.text}>
          Если <b>false</b> — запрос <b>не выполняется</b>. Полезно для поиска
          (только после ввода) или загрузки деталей только после выбора.
        </p>
        <code className={styles.code}>enabled: query.trim().length {'>='} 2</code>
        <p className={styles.text}>
          У нас: поиск запускается только когда введено 2+ символа. Детали
          поста — только при наличии id.
        </p>
      </div>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Что проверить</h2>
        <ul className={styles.list}>
          <li>Открыть «Посты» → запрос. Перейти на «О кэше» → вернуться → НЕТ нового запроса (5 минут ещё не прошло).</li>
          <li>Открыть DevTools → Network — убедиться, что запроса нет.</li>
          <li>Открыть React Query Devtools (иконка снизу) — увидеть запись query со статусом fresh.</li>
          <li>Открыть «Поиск» → ничего не уходит, пока не введёшь 2+ символа.</li>
          <li>Ввести «re» → запрос; «react» → новый запрос; стереть до «r» → enabled: false, запрос НЕ уходит.</li>
          <li>Нажать «Refetch» в «Постах» — принудительный запрос, время в панели меняется.</li>
        </ul>
      </div>
    </div>
  )
}