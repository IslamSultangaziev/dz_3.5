import { Link } from 'react-router-dom'
import styles from './PostCard.module.css'

export function PostCard({ post }) {
  const reactions =
    typeof post.reactions === 'number'
      ? post.reactions
      : post.reactions?.likes ?? 0

  return (
    <Link to={`/posts/${post.id}`} className={styles.card}>
      <h3 className={styles.title}>{post.title}</h3>
      <p className={styles.body}>
        {post.body.length > 100 ? post.body.slice(0, 100) + '…' : post.body}
      </p>
      <div className={styles.meta}>
        <span>❤️ {reactions}</span>
        <span>👁 {post.views ?? 0}</span>
      </div>
    </Link>
  )
}