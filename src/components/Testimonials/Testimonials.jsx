import styles from "./Testimonials.module.css";
import Title from "../Title/Title";
import { testimonialsTitle } from "../../data/titles";
import TestimonialCard from "../TestimonialCard/TestimonialCard";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { testimonialsCards } from "../../data/testimonialsCards";

const Testimonials = () => {
  return (
    <section className={styles.testimonials}>
      <Title title={testimonialsTitle} />
      <div className={styles.carousel}>
        <span className={styles.icon}>
          <FaArrowLeft />
        </span>
        <div className={styles.testimonialCards}>
          {testimonialsCards.map((card, index) => (
            <TestimonialCard key={index} card={card} />
          ))}
        </div>
        <span className={styles.icon}>
          <FaArrowRight />
        </span>
      </div>
    </section>
  );
};

export default Testimonials;
