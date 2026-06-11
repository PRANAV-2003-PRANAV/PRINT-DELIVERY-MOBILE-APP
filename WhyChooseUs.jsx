import React from 'react';
import styles from './WhyChooseUs.module.css';
import { CheckCircleIcon, WhyChooseUsIllustration } from './IllustrationSvgs';

export default function WhyChooseUs() {
  const benefits = [
    'High quality prints',
    'Fast delivery',
    'Secure & Private',
    'Affordable pricing'
  ];

  return (
    <div className={styles.container}>
      <h3 className={styles.heading}>Why choose Aspirra Print ?</h3>
      <div className={styles.contentRow}>
        <ul className={styles.list}>
          {benefits.map((benefit, index) => (
            <li key={index} className={styles.listItem}>
              <div className={styles.checkWrapper}>
                <CheckCircleIcon className={styles.checkIcon} />
              </div>
              <span className={styles.benefitText}>{benefit}</span>
            </li>
          ))}
        </ul>
        
        <div className={styles.illustrationWrapper}>
          <WhyChooseUsIllustration />
        </div>
      </div>
    </div>
  );
}
