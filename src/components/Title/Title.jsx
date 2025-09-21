import styles from "./Title.module.css";

const Title = ({ title }) => {
  return (
    <div className={styles.titleContainer}>
      <h4 className={styles.subTitle}>{title.subTitle}</h4>
      <h2 className={styles.title}>{title.title}</h2>
      <p className={styles.description}>{title.description}</p>
    </div>
  );
};

export default Title;
