import styles from "./FooterPagesLinks.module.css";

const FooterPagesLinks = ({ pageInfo }) => {
  return (
    <div className={styles.linksGroup}>
      <h4>{pageInfo.title}</h4>
      <ul>
        {pageInfo.links.map((link, index) => (
          <li key={index}>{link}</li>
        ))}
      </ul>
    </div>
  );
};

export default FooterPagesLinks;
