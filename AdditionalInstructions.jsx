import React from 'react';
import styles from './AdditionalInstructions.module.css';

export default function AdditionalInstructions({ value, onChange }) {
  return (
    <div className={styles.container}>
      <h3 className={styles.heading}>Additional Instructions (optional)</h3>
      <textarea
        className={styles.textarea}
        placeholder="Eg : Print on thick paper"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
      />
    </div>
  );
}
