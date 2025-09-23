import { HiArrowRight } from "react-icons/hi";
import styles from "./PageCard.module.css";

const PageCard = ({ card }) => {
  return (
    <div className={styles.pageCard}>
      <h3>{card.title}</h3>
      <div className={styles.line}>
        <span className={styles.circle} />
        {Array.from({ length: 6 }).map((_, index) => (
          <div className={styles.dash} key={index}>
            <span />
          </div>
        ))}
        <span className={styles.circle} />
      </div>
      <p>{card.description}</p>
      <button>
        Learn More <HiArrowRight />
      </button>
    </div>
  );
};

export default PageCard;
