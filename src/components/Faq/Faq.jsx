import styles from "./Faq.module.css";
import Title from "../Title/Title";
import { faqTitle } from "../../data/titles";
import FaqCard from "../FaqCard/FaqCard";
import { faqCards } from "../../data/faqCards";
import { useState } from "react";

const Faq = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className={styles.faq}>
      <Title title={faqTitle} />

      <div className={styles.faqRow}>
        <div className={styles.faqCol}>
          {faqCards.slice(0, Math.ceil(faqCards.length / 2)).map((card) => (
            <FaqCard key={card.id} card={card} open={open} setOpen={setOpen} />
          ))}
        </div>

        <div className={styles.faqCol}>
          {faqCards
            .slice(Math.ceil(faqCards.length / 2), faqCards.length)
            .map((card) => (
              <FaqCard
                key={card.id}
                card={card}
                open={open}
                setOpen={setOpen}
              />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
