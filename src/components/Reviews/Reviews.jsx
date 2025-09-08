import styles from './Reviews.module.css';

const Reviews = ({ reviews }) => {
  if (!reviews || reviews.length === 0) {
    return (
      <div className={styles.noReviews}>
        <p>No reviews yet. Be the first to review this camper!</p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {reviews.map(({ reviewer_name, reviewer_rating, comment }, index) => {
        const firstLetter = reviewer_name?.charAt(0)?.toUpperCase() || 'A';
        const rating = Math.min(Math.max(reviewer_rating || 0, 0), 5);

        return (
          <li key={index} className={styles.review}>
            <div className={styles.dataPart}>
              <div className={styles.leftColumn}>
                <div className={styles.avatar}>{firstLetter}</div>
              </div>

              <div className={styles.rightColumn}>
                <h4 className={styles.name}>{reviewer_name || 'Anonymous'}</h4>
                <div className={styles.stars}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={`star-${index}-${i}`}
                      className={styles.starIcon}
                      width={16}
                      height={16}
                    >
                      <use
                        xlinkHref={`/sprite.svg#${
                          i < rating ? 'icon-star-gold' : 'icon-star'
                        }`}
                      />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
            <div className={styles.commentPart}>
              <p className={styles.comment}>
                {comment || 'No comment provided.'}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default Reviews;
