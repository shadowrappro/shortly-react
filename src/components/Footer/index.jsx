import React from 'react'
import styles from '../Footer/Footer.module.css'
import shortlyImg from '../../assets/img/shortly-white.svg'
import facebookImg from "../../assets/img/facebook.svg"
import twitterImg from "../../assets/img/twitter.svg"
import pinterestImg from "../../assets/img/pinterest.svg"
import instagramImg from "../../assets/img/instagram.svg"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.footerSection} container`}>

        <a href="#">
          <img className={styles.shortlyWhiteLogo} src={shortlyImg} alt="shortly-white-logo" />
        </a>

        <div className={styles.footerLinks}>
          
          <ul className={`${styles.footerLinksList} ${styles.footerOne}`}>
            <li><a className={styles.company} href="#">Features</a></li>
            <li><a className={styles.footerA} href="#">Link Shortening</a></li>
            <li><a className={styles.footerA} href="#">Branded Links</a></li>
            <li><a className={styles.footerA} href="#">Analytics</a></li>
          </ul>

          <ul className={`${styles.footerLinksList} ${styles.footerTwo}`}>
            <li><a className={styles.company} href="#">Resources</a></li>
            <li><a className={styles.footerA} href="#">Blog</a></li>
            <li><a className={styles.footerA} href="#">Developers</a></li>
            <li><a className={styles.footerA} href="#">Support</a></li>
          </ul>

          <ul className={`${styles.footerLinksList} ${styles.footerThree}`}>
            <li><a className={styles.company} href="#">Company</a></li>
            <li><a className={styles.footerA} href="#">About</a></li>
            <li><a className={styles.footerA} href="#">OurTeam</a></li>
            <li><a className={styles.footerA} href="#">Careers</a></li>
            <li><a className={styles.footerA} href="#">Contact</a></li>
          </ul>

          <div className={styles.footerSocials}>
            <ul className={styles.socials}>
              <li><a href="#"><img src={facebookImg} alt="facebook-logo" /></a></li>
              <li><a href="#"><img src={twitterImg} alt="twitter-logo" /></a></li>
              <li><a href="#"><img src={pinterestImg} alt="pinterest-logo" /></a></li>
              <li><a href="#"><img src={instagramImg} alt="instagram-logo" /></a></li>
            </ul>
          </div>

        </div>

      </div>
    </footer>
  )
}
