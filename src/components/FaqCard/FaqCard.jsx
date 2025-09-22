import styles from "./FaqCard.module.css";

const FaqCard = ({ card, open, setOpen }) => {
  const handleOpen = () => {
    if (card.id !== open) setOpen(card.id);
    else setOpen(null);
  };

  return (
    <div className={open === card.id ? styles.open : styles.faqCard}>
      <div className={styles.question} onClick={handleOpen}>
        <h3>{card.question}</h3>
        <span>{open === card.id ? "-" : "+"}</span>
      </div>
      <p className={styles.answer}>{card.answer}</p>
    </div>
  );
};

export default FaqCard;
