import styles from "./Header.module.css";

/**
 * Header
 *
 * Lightweight header used across pages. Keeps the app title in one place
 * so it's easy to find and update for beginners exploring the project.
 *
 * @component
 * @returns {JSX.Element} Header element with app title
 */
export default function Header() {
  return (
    <header className={styles.appHeader}>
      <h1>🎙️ Podcast App</h1>
    </header>
  );
}
