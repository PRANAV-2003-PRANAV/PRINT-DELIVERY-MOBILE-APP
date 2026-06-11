import React from 'react';
import styles from './ServiceCard.module.css';

export default function ServiceCard({
  title,
  description,
  formats = [],
  buttonText,
  icon: IconComponent,
  illustration: IllustrationComponent,
  onClick
}) {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.leftContent}>
        <div className={styles.headerRow}>
          <div className={styles.iconWrapper}>
            {IconComponent && <IconComponent />}
          </div>
          <h3 className={styles.title}>{title}</h3>
        </div>
        
        <p className={styles.description}>{description}</p>
        
        <div className={styles.formatsRow}>
          {formats.map((format, index) => (
            <span key={index} className={styles.formatBadge}>
              {format}
            </span>
          ))}
        </div>
        
        <button className={styles.ctaButton} onClick={(e) => {
          e.stopPropagation();
          if (onClick) onClick();
        }}>
          {buttonText}
        </button>
      </div>
      
      <div className={styles.rightContent}>
        {IllustrationComponent && <IllustrationComponent />}
      </div>
    </div>
  );
}
