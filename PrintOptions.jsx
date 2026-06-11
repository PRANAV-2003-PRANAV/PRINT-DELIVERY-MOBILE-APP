import React, { useState } from 'react';
import styles from './PrintOptions.module.css';
import {
  Circle,
  Contrast,
  Palette,
  FileText,
  Book,
  BookOpen,
  AlignJustify,
  RotateCcw,
  StickyNote,
  Star,
  Layers,
  Link2,
  Rows3,
} from 'lucide-react';

import looseImg from '../assets/loose.png';
import spiralImg from '../assets/spiral.png';
import spiralMedImg from '../assets/spi med.png';
import softImg from '../assets/soft.png';
import hardImg from '../assets/hard.png';
import rexinImg from '../assets/rex.png';
import wiroImg from '../assets/wiro.png';
import glossImg from '../assets/glass.png';
import perfectImg from '../assets/perfect.png';
import portraitImg from '../assets/potr.png';
import landscapeImg from '../assets/land.png';
import colorImg from '../assets/col.png';

// ─── B&W Icon ─────────────────────────────────────────────────────────────────
const BwIcon = () => (
  <svg viewBox="0 0 28 20" fill="none" className={styles.optionIcon}>
    <circle cx="9" cy="10" r="8" fill="#FFFFFF" stroke="#2D3748" strokeWidth="1.5"/>
    <circle cx="19" cy="10" r="8" fill="#2D3748" stroke="#2D3748" strokeWidth="1.5"/>
    <path
      d="M14 2.5A7.97 7.97 0 0 1 19 1a8 8 0 0 1 0 16 8 8 0 0 1-5-1.5"
      fill="#2D3748"
      stroke="none"
    />
    {/* Half-and-half centre blend */}
    <path
      d="M14 2.5a8 8 0 0 0 0 15"
      fill="#2D3748"
      stroke="none"
    />
    <path
      d="M14 2.5a8 8 0 0 1 0 15"
      fill="#FFFFFF"
      stroke="none"
    />
    <circle cx="9"  cy="10" r="8" fill="none" stroke="#2D3748" strokeWidth="1.5"/>
    <circle cx="19" cy="10" r="8" fill="none" stroke="#2D3748" strokeWidth="1.5"/>
  </svg>
);

// ─── Color Icon (RGB ink circles) ────────────────────────────────────────────
const ColorIcon = () => (
  <img src={colorImg} alt="Color" className={styles.optionIcon} style={{ width: '28px', height: '24px', objectFit: 'contain' }} />
);

// ─── Portrait Icon ────────────────────────────────────────────────────────────
const PortraitIcon = () => (
  <img src={portraitImg} alt="Portrait" className={styles.chipIcon} style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
);

// ─── Landscape Icon ───────────────────────────────────────────────────────────
const LandscapeIcon = () => (
  <img src={landscapeImg} alt="Landscape" className={styles.chipIcon} style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
);

// ─── Binding Icons ────────────────────────────────────────────────────────────
const BindingIcon = ({ type }) => {
  const imgStyle = { width: '24px', height: '24px', objectFit: 'contain', className: styles.gridIcon };
  switch (type) {
    case 'loose':
      return <img src={looseImg} alt="Loose Sheets" {...imgStyle} />;
    case 'spiral':
      return <img src={spiralImg} alt="Spiral Binding" {...imgStyle} />;
    case 'spiral_med':
      return <img src={spiralMedImg} alt="Spiral Medium Binding" {...imgStyle} />;
    case 'soft':
      return <img src={softImg} alt="Soft Binding" {...imgStyle} />;
    case 'hard':
      return <img src={hardImg} alt="Hard Binding" {...imgStyle} />;
    case 'rexin':
      return <img src={rexinImg} alt="Rexin Binding" {...imgStyle} />;
    case 'wiro':
      return <img src={wiroImg} alt="Wiro Binding" {...imgStyle} />;
    case 'gloss':
      return <img src={glossImg} alt="Gloss Binding" {...imgStyle} />;
    case 'perfect':
      return <img src={perfectImg} alt="Perfect Binding" {...imgStyle} />;
    default:
      return <FileText size={18} className={styles.gridIcon} />;
  }
};

export default function PrintOptions({ options, onOptionChange }) {
  const [isBindingOpen, setIsBindingOpen] = useState(true);

  const bindingOptions = [
    { id: 'loose',      label: 'Loose Sheets',   price: 0,   priceLabel: 'Free' },
    { id: 'spiral',     label: 'Spiral',          price: 120, priceLabel: '₹120' },
    { id: 'soft',       label: 'Soft',            price: 80,  priceLabel: '₹80'  },
    { id: 'hard',       label: 'Hard',            price: 100, priceLabel: '₹100' },
    { id: 'rexin',      label: 'Rexin',           price: 150, priceLabel: '₹150' },
    { id: 'spiral_med', label: 'Spiral Medium',   price: 70,  priceLabel: '₹70'  },
    { id: 'wiro',       label: 'Wiro',            price: 60,  priceLabel: '₹60'  },
    { id: 'gloss',      label: 'Gloss',           price: 70,  priceLabel: '₹70'  },
    { id: 'perfect',    label: 'Perfect',         price: 85,  priceLabel: '₹85'  },
  ];

  const getBindingLabel = (id) => {
    const found = bindingOptions.find(o => o.id === id);
    return found ? found.label : 'Loose Sheets';
  };

  return (
    <div className={styles.optionsContainer}>

      {/* Both Sides Toggle */}
      <div className={styles.bothSidesRow}>
        <span className={styles.optionTitle}>Print on Both sides</span>
        <button
          className={`${styles.toggleSwitch} ${options.bothSides ? styles.toggleActive : ''}`}
          onClick={() => onOptionChange('bothSides', !options.bothSides)}
          aria-label="Toggle Print on Both Sides"
        >
          <span className={styles.toggleKnob}></span>
        </button>
      </div>

      {/* Print Color Selector */}
      <div className={styles.sectionBlock}>
        <h4 className={styles.sectionLabel}>Print Color</h4>
        <div className={styles.colorGrid}>
          <button
            className={`${styles.colorCard} ${options.color === 'bw' ? styles.cardSelected : ''}`}
            onClick={() => onOptionChange('color', 'bw')}
          >
            <div className={styles.cardHeader}>
              <BwIcon />
              <div className={styles.cardText}>
                <span className={styles.cardTitle}>B &amp; W</span>
                <span className={styles.cardPrice}>• ₹2/page</span>
              </div>
            </div>
          </button>

          <button
            className={`${styles.colorCard} ${options.color === 'color' ? styles.cardSelected : ''}`}
            onClick={() => onOptionChange('color', 'color')}
          >
            <div className={styles.cardHeader}>
              <ColorIcon />
              <div className={styles.cardText}>
                <span className={styles.cardTitle}>Color</span>
                <span className={styles.cardPrice}>• ₹10/page</span>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Orientation Selector */}
      <div className={styles.sectionBlock}>
        <h4 className={styles.sectionLabel}>Orientation</h4>
        <div className={styles.orientationRow}>
          <button
            className={`${styles.chipButton} ${options.orientation === 'portrait' ? styles.chipSelected : ''}`}
            onClick={() => onOptionChange('orientation', 'portrait')}
          >
            <PortraitIcon />
            <span>Portrait</span>
          </button>

          <button
            className={`${styles.chipButton} ${options.orientation === 'landscape' ? styles.chipSelected : ''}`}
            onClick={() => onOptionChange('orientation', 'landscape')}
          >
            <LandscapeIcon />
            <span>Landscape</span>
          </button>
        </div>
      </div>

      {/* Binding Grid Selector */}
      <div className={styles.sectionBlock}>
        <div
          className={styles.bindingHeader}
          onClick={() => setIsBindingOpen(!isBindingOpen)}
        >
          <div className={styles.bindingTitleGroup}>
            <span className={styles.sectionLabel}>Binding</span>
            <span className={styles.bindingActiveLabel}>• {getBindingLabel(options.binding)}</span>
          </div>
          <span className={`${styles.chevron} ${isBindingOpen ? styles.chevronOpen : ''}`}>▼</span>
        </div>

        {isBindingOpen && (
          <div className={styles.bindingGrid}>
            {bindingOptions.map((opt) => (
              <button
                key={opt.id}
                className={`${styles.bindingCard} ${options.binding === opt.id ? styles.bindingSelected : ''}`}
                onClick={() => onOptionChange('binding', opt.id)}
              >
                <BindingIcon type={opt.id} />
                <div className={styles.bindingCardInfo}>
                  <span className={styles.bindingName}>{opt.label}</span>
                  <span className={styles.bindingPrice}>{opt.priceLabel}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
