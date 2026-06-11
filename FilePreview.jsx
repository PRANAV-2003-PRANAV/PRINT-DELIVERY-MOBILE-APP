import React from 'react';
import styles from './FilePreview.module.css';
import { X, ChevronRight, Upload } from 'lucide-react';

export default function FilePreview({ 
  copies, 
  onCopiesChange, 
  files = [], 
  activeFileIndex = 0, 
  onActiveFileChange,
  onAddFile,
  onRemoveFile
}) {
  const increment = () => onCopiesChange(copies + 1);
  const decrement = () => {
    if (copies > 1) onCopiesChange(copies - 1);
  };

  const handleNext = () => {
    if (files.length > 1) {
      onActiveFileChange((activeFileIndex + 1) % files.length);
    }
  };

  const activeFile = files[activeFileIndex];

  // Helper page render content based on file type
  const renderPageLines = (file) => {
    if (!file) return null;
    if (file.type === 'image') {
      return (
        <div className={styles.imagePageGraphic}>
          <svg viewBox="0 0 40 40" fill="none" stroke="#A0AEC0" strokeWidth="1.5" style={{ width: '100%', height: '100%' }}>
            <rect x="5" y="5" width="30" height="30" rx="2" />
            <path d="M5,30 L15,20 L25,30 L35,15 L35,30 Z" fill="#E2E8F0" />
            <circle cx="28" cy="12" r="3" fill="#ECC94B" stroke="none" />
          </svg>
        </div>
      );
    }
    // Word / doc style
    if (file.type === 'doc') {
      return (
        <div className={styles.pageLines}>
          <div className={`${styles.line} ${styles.lineDoc}`}></div>
          <div className={styles.line}></div>
          <div className={styles.line}></div>
          <div className={styles.line}></div>
          <div className={styles.line}></div>
          <div className={styles.line}></div>
        </div>
      );
    }
    // PDF lines default
    return (
      <div className={styles.pageLines}>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
      </div>
    );
  };

  return (
    <div className={styles.container}>
      {/* File Preview Header */}
      <div className={styles.headerRow}>
        <h3 className={styles.heading}>File Preview</h3>
        <button className={styles.addFileButton} onClick={onAddFile}>
          <span className={styles.plusSymbol}>+</span> Add File
        </button>
      </div>

      {files.length === 0 ? (
        /* Empty Upload state */
        <div className={styles.emptyContainer} onClick={onAddFile}>
          <div className={styles.uploadIconCircle}>
            <Upload size={26} strokeWidth={2} />
          </div>
          <p className={styles.emptyTitle}>No files uploaded</p>
          <p className={styles.emptySubtitle}>Tap here to select a print document</p>
        </div>
      ) : (
        /* Carousel Track */
        <>
          <div className={styles.carouselContainer}>
            <div className={styles.carouselTrack}>
              {/* Left Page (Previous file, if exists) */}
              <div 
                className={`${styles.pageItem} ${styles.pageSide} ${activeFileIndex > 0 ? styles.clickablePage : styles.pageInvisible}`}
                onClick={() => activeFileIndex > 0 && onActiveFileChange(activeFileIndex - 1)}
              >
                {activeFileIndex > 0 && renderPageLines(files[activeFileIndex - 1])}
              </div>

              {/* Center Page (Active File) */}
              <div className={`${styles.pageItem} ${styles.pageCenter}`}>
                <span className={`${styles.pdfTag} ${styles[activeFile.type + 'Tag']}`}>
                  {activeFile.type.toUpperCase()}
                </span>
                <button 
                  className={styles.deleteButton} 
                  onClick={() => onRemoveFile(activeFileIndex)}
                  aria-label="Remove file"
                >
                   <X size={11} />
                </button>
                {renderPageLines(activeFile)}
              </div>

              {/* Right Page (Next file, if exists) */}
              <div 
                className={`${styles.pageItem} ${styles.pageSide} ${activeFileIndex < files.length - 1 ? styles.clickablePage : styles.pageInvisible}`}
                onClick={() => activeFileIndex < files.length - 1 && onActiveFileChange(activeFileIndex + 1)}
              >
                {activeFileIndex < files.length - 1 && renderPageLines(files[activeFileIndex + 1])}
              </div>
            </div>

            {/* Carousel Next Arrow */}
            {files.length > 1 && (
              <button className={styles.nextArrowButton} onClick={handleNext} aria-label="Next page">
                <ChevronRight size={16} />
              </button>
            )}

            {/* Carousel Dots */}
            {files.length > 1 && (
              <div className={styles.carouselDots}>
                {files.map((_, idx) => (
                  <span 
                    key={idx} 
                    className={`${styles.dot} ${activeFileIndex === idx ? styles.dotActive : ''}`}
                    onClick={() => onActiveFileChange(idx)}
                    style={{ cursor: 'pointer' }}
                  ></span>
                ))}
              </div>
            )}
          </div>

          {/* File Info and Copies Counter Row */}
          <div className={styles.infoRow}>
            <div className={styles.fileDetails}>
              <h4 className={styles.fileName}>{activeFile.name}</h4>
              <p className={styles.fileMeta}>
                <span>File {activeFileIndex + 1}</span> • <span>{activeFile.size}</span> • <span>{activeFile.pages} page</span>
              </p>
            </div>

            <div className={styles.counterSection}>
              <div className={styles.counterBox}>
                <button className={styles.counterBtn} onClick={decrement} disabled={copies <= 1}>
                  −
                </button>
                <span className={styles.counterVal}>{copies}</span>
                <button className={styles.counterBtn} onClick={increment}>
                  +
                </button>
              </div>
              <span className={styles.counterLabel}>Copies</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
