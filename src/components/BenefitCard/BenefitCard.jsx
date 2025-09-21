import styles from "./BenefitCard.module.css";

const BenefitCard = ({ card }) => {
  return (
    <div className={styles.card}>
      <img src={card?.icon} alt="icon" />
      <div className={styles.content}>
        <h3>{card?.title}</h3>
        <p>{card?.description}</p>
      </div>
    </div>
  );
};

export default BenefitCard;
