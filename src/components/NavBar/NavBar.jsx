import { HiOutlineMenuAlt3 } from "react-icons/hi";
import styles from "./NavBar.module.css";
import { useState } from "react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.navBar}>
      <div className={styles.logo}>
        <img src="/assets/images/logo.png" alt="logo" />
        <h1>Little Learners</h1>
      </div>

      <div className={isOpen ? styles.mobileMenu : styles.menu}>
        <ul>
          <li className={styles.active}>Home</li>
          <li>About Us</li>
          <li>Academics</li>
          <li>Admissions</li>
          <li>Student Life</li>
          <li>Contact</li>
        </ul>
      </div>

      <span className={styles.menuIcon} onClick={() => setIsOpen(!isOpen)}>
        <HiOutlineMenuAlt3 />
      </span>
    </nav>
  );
};

export default NavBar;
