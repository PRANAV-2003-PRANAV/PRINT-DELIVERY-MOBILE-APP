import React from 'react';
import styles from './PrintSetupHeader.module.css';
import { BackArrowIcon } from './IllustrationSvgs';

export default function PrintSetupHeader({ onBack }) {
  return (
    <header className={styles.header}>
      <button className={styles.backButton} onClick={onBack} aria-label="Go back">
        <BackArrowIcon />
      </button>
      <h1 className={styles.title}>Print Setup</h1>
    </header>
  );
}
