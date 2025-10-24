import React from 'react'
import styles from '../Header/Header.module.css'
import shortlyImg from '../../assets/img/shortly.svg'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>

        <div className={styles.headerSection}>
          <a className={styles.headerImg} href="#">
            <img className={styles.headerLogo} src={shortlyImg} alt="shortly-logo" />
          </a>

          <nav className={styles.headerLinks}>
            <ul className={styles.headerLink}>
              <li><a className={styles.headerA} href="#">Features</a></li>
              <li><a className={styles.headerA} href="#">Pricing</a></li>
              <li><a className={styles.headerA} href="#">Resources</a></li>
            </ul>
          </nav>
        </div>

        <div className={styles.headerSignup}>
          <ul className={styles.headerLogin}>
            <li><a className={styles.loginA} href="#">Login</a></li>
            <li><a className={styles.signUp} href="#">Sign Up</a></li>
          </ul>
        </div>

        <input
          type="checkbox"
          id="burger-toggle"
          className={styles.burgerToggle}
          hidden
        />

        <label htmlFor="burger-toggle" className={styles.burgerMenu}>
          <svg width="26" height="26" viewBox="0 0 15 15" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path d="M14 12.85L1 12.85L1 14.15L14 14.15L14 12.85ZM14 8.85002L1 8.85002L1 10.15L14 10.15L14 8.85002ZM1 4.85003L14 4.85003L14 6.15003L1 6.15002L1 4.85003ZM14 0.850025L1 0.850025L1 2.15002L14 2.15002L14 0.850025Z"
              fill="currentColor"></path>
          </svg>
        </label>

        <div className={styles.burgerNav}>
          <ul>
            <li><a href="#">Features</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Resources</a></li>
            <li><a href="#">Login</a></li>
            <li><a href="#">Sign Up</a></li>
          </ul>
        </div>

      </div>
    </header>
  )
}
