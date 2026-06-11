import React from 'react';
import styles from './OrderSummary.module.css';
import { FilePdfIcon } from './IllustrationSvgs';

export default function OrderSummary({ copies, options, files = [], activeFileIndex = 0 }) {
  // Binding prices lookup
  const bindingPrices = {
    loose: { label: 'Loose Sheets', price: 0 },
    spiral: { label: 'Spiral', price: 120 },
    soft: { label: 'Soft', price: 80 },
    hard: { label: 'Hard', price: 100 },
    rexin: { label: 'Rexin', price: 150 },
    spiral_med: { label: 'Spiral Medium', price: 70 },
    wiro: { label: 'Wiro', price: 60 },
    gloss: { label: 'Gloss', price: 70 },
    perfect: { label: 'Perfect', price: 85 },
  };

  const activeFile = files[activeFileIndex];

  // Calculate cumulative stats
  const totalBasePages = files.reduce((sum, f) => sum + f.pages, 0);
  const totalPagesCumulative = totalBasePages * copies;
  
  const printRate = options.color === 'bw' ? 2 : 10;
  const printCost = totalPagesCumulative * printRate;
  
  const bindingInfo = bindingPrices[options.binding] || { label: 'Loose Sheets', price: 0 };
  
  // Binding cost is applied per document, or per copy?
  // Let's assume binding is applied per copy if binding is selected
  const bindingCost = bindingInfo.price * (bindingInfo.price > 0 ? copies : 1);

  const subtotal = printCost + bindingCost;
  
  // Delivery charges base
  const deliveryCharge = 10;
  const handlingCharge = 5;

  const totalAmount = subtotal + deliveryCharge; 
  
  // Student discount: 30% on print cost + binding discount (₹17 per copies if bound)
  const printDiscount = Math.round(printCost * 0.3);
  const bindingDiscount = bindingCost > 0 ? (17 * copies) : 0;
  const discountAmount = printDiscount + bindingDiscount;

  const totalSaved = discountAmount + deliveryCharge + handlingCharge;
  const grandTotal = totalAmount;

  if (files.length === 0) {
    return (
      <div className={styles.container}>
        <h3 className={styles.heading}>Order Summary</h3>
        <p className={styles.emptyTextSummary}>No files in print queue. Please add files to calculate estimate.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.heading}>Order Summary</h3>

      {/* Embedded File Details Card */}
      <div className={styles.fileDetailsCard}>
        <div className={styles.pdfIconWrapper}>
          <FilePdfIcon />
        </div>
        <div className={styles.fileDetailsText}>
          <h4 className={styles.fileName}>{activeFile.name}</h4>
          <p className={styles.metaLine}>
            <span>• {files.length} {files.length === 1 ? 'File' : 'Files'}</span>
            <span>• {activeFile.size}</span>
            <span>• {totalPagesCumulative} page{totalPagesCumulative === 1 ? '' : 's'}</span>
            <span>• {options.color === 'bw' ? 'B & W' : 'Color'}</span>
            <span>• {bindingInfo.label}</span>
            <span>• {options.bothSides ? 'Double Side' : 'Single Side'}</span>
          </p>
        </div>
      </div>

      {/* Calculations Breakdown */}
      <div className={styles.calcBlock}>
        {/* Total Amount Row with Saved Badge */}
        <div className={styles.calcRow}>
          <div className={styles.labelWithBadge}>
            <span className={styles.rowLabel}>Total Amount</span>
            {totalSaved > 0 && (
              <span className={styles.savedBadge}>
                <span className={styles.savedLeaf}>✔</span> You Saved ₹ {totalSaved}
              </span>
            )}
          </div>
          <span className={styles.rowVal}>₹{totalAmount}</span>
        </div>

        {/* Printa Discount Row */}
        <div className={styles.calcRow}>
          <span className={styles.rowLabel}>Printa Discount ( School Student )</span>
          <div className={styles.discountValCol}>
            <span className={styles.rowVal}>-₹{discountAmount}</span>
            <span className={styles.percentageLabel}>30%</span>
          </div>
        </div>

        {/* Delivery Charge Row */}
        <div className={styles.calcRow}>
          <span className={styles.rowLabel}>Delivery Charge</span>
          <div className={styles.discountValCol}>
            <span className={`${styles.rowVal} ${styles.crossedOut}`}>₹{deliveryCharge}</span>
            <span className={styles.freeLabel}>Free</span>
          </div>
        </div>

        {/* Handling Charge Row */}
        <div className={styles.calcRow}>
          <span className={styles.rowLabel}>Handling Charge</span>
          <div className={styles.discountValCol}>
            <span className={`${styles.rowVal} ${styles.crossedOut}`}>₹{handlingCharge}</span>
            <span className={styles.freeLabel}>Free</span>
          </div>
        </div>

        {/* Grand Total Green Pill Bar */}
        <div className={styles.grandTotalBar}>
          <span className={styles.grandTotalLabel}>Grand Total</span>
          <span className={styles.grandTotalVal}>₹{grandTotal}</span>
        </div>
      </div>
    </div>
  );
}
