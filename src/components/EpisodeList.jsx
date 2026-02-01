import styles from "./EpisodeList.module.css";

/**
 * EpisodeList
 *
 * Renders the episodes for a single season. Each list item shows the
 * episode number, title, a short description (truncated for readability),
 * and an image when available.
 *
 * @component
 * @param {{episodes: Array<Object>, seasonImage?: string}} props
 * @param {Array<Object>} props.episodes - Episodes to render
 * @param {string} [props.seasonImage] - Optional fallback image for episodes
 * @returns {JSX.Element} Episode list UI
 */
export default function EpisodeList({ episodes, seasonImage }) {
  /**
   * Shortens episode description to a maximum of 150 characters
   *
   * @param {string} description - The full episode description
   * @param {number} maxLength - Maximum characters to show (default: 150)
   * @returns {string} Shortened description with ellipsis if truncated
   */
  const shortenDescription = (description, maxLength = 150) => {
    if (!description) return "No description available.";
    if (description.length <= maxLength) return description;
    return description.substring(0, maxLength) + "...";
  };

  return (
    <div className={styles.episodeListContainer}>
      {episodes && episodes.length > 0 ? (
        <ul className={styles.episodeList}>
          {episodes.map((episode, index) => {
            const episodeNumber = index + 1;

            return (
              <li key={episodeNumber} className={styles.episodeItem}>
                <div className={styles.episodeContent}>
                  <div className={styles.episodeHeader}>
                    <span className={styles.episodeNumber}>
                      Episode {episodeNumber}
                    </span>
                    <h4 className={styles.episodeTitle}>{episode.title}</h4>
                  </div>

                  <p className={styles.episodeDescription}>
                    {shortenDescription(episode.description)}
                  </p>
                </div>

                {(episode.image || seasonImage) && (
                  <img
                    src={episode.image || seasonImage}
                    alt={episode.title}
                    className={styles.episodeImage}
                  />
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={styles.noEpisodes}>No episodes found for this season.</p>
      )}
    </div>
  );
}
