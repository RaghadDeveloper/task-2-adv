import styles from "./ExploreMore.module.css";
import Title from "../Title/Title";
import { ExploreTitle } from "../../data/titles";
import PageCard from "../PageCard/PageCard";
import { PagesCards } from "../../data/PagesCards";

const ExploreMore = () => {
  return (
    <section className={styles.exploreMore}>
      <Title title={ExploreTitle} />

      <div className={styles.pageCards}>
        {PagesCards.map((card, index) => (
          <PageCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default ExploreMore;
