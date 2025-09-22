import styles from "./TestimonialCard.module.css";

const TestimonialCard = ({ card }) => {
  return (
    <div className={styles.testimonialCard}>
      <img src={card.img} alt="user Img" className={styles.userImg} />

      <h3 className={styles.userName}>{card.name}</h3>

      <div className={styles.stars}>
        {Array.from({ length: card.stars }).map((_, index) => (
          <img
            key={index}
            src="/assets/images/testimonials/star.png"
            alt="star"
          />
        ))}
      </div>

      <p className={styles.userComment}>{card.comment}</p>
    </div>
  );
};

export default TestimonialCard;
