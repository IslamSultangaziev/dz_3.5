import { NavLink, Outlet } from 'react-router-dom'
import styles from './Layout.module.css'

export function Layout() {
  const navClass = ({ isActive }) => (isActive ? styles.active : styles.link)

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.logo}>⚡ useQuery Demo</div>
        <nav className={styles.nav}>
          <NavLink to="/" end className={navClass}>Посты</NavLink>
          <NavLink to="/search" className={navClass}>Поиск</NavLink>
          <NavLink to="/about" className={navClass}>О кэше</NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}