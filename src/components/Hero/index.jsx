import React from 'react'
import styles from './Hero.module.css'
import heroCompImg from '../../assets/img/working_with_computer.svg'
import heroBackImg from '../../assets/img/hero-bck-img.svg'

export default function Hero() {
  return (
    <section className={`${styles.heroSection} container`}>
      <div className={styles.hero}>

        <img className={styles.heroImg} src={heroCompImg} alt="hero-img" />
        <img className={styles.heroBackImg} src={heroBackImg} alt="hero-background-img" />

        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            More than just shorter links
          </h1>

          <p className={styles.heroText}>
            Build your brand’s recognition and get detailed insights on how your links are performing.
          </p>

          <a className={styles.heroButton} href="#">Get Started</a>
        </div>

      </div>
    </section>
  )
}
