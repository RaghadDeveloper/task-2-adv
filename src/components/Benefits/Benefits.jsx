import styles from "./Benefits.module.css";
import Title from "../Title/Title";
import BenefitCard from "../BenefitCard/BenefitCard";
import { benefitsTitle } from "../../data/titles";
import { benefitsCards } from "../../data/benefitsCards";

const Benefits = () => {
  return (
    <section className={styles.benefits}>
      <Title title={benefitsTitle} />

      <div className={styles.cardsGroup}>
        {benefitsCards.map((card, index) => (
          <BenefitCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default Benefits;
