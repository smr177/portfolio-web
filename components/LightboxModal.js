'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './LightboxModal.module.css';

export default function LightboxModal({ images, currentIndex, onClose, onPrev, onNext }) {
  const overlayRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  const currentImage = Array.isArray(images) ? images[currentIndex] : images;
  const isMultiple = Array.isArray(images) && images.length > 1;

  return (
    <div className={styles.overlay} ref={overlayRef} onClick={handleOverlayClick}>
      <div className={styles.container}>
        {/* Close */}
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        {/* Prev */}
        {isMultiple && onPrev && (
          <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={onPrev} aria-label="Previous">
            <ChevronLeft size={22} />
          </button>
        )}

        {/* Image */}
        <div className={styles.imgWrap}>
          <img
            src={currentImage?.src || currentImage}
            alt={currentImage?.alt || 'Portfolio artwork'}
            className={styles.img}
          />
          {currentImage?.caption && (
            <p className={styles.caption}>{currentImage.caption}</p>
          )}
        </div>

        {/* Next */}
        {isMultiple && onNext && (
          <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={onNext} aria-label="Next">
            <ChevronRight size={22} />
          </button>
        )}

        {/* Dots */}
        {isMultiple && (
          <div className={styles.dots}>
            {images.map((_, i) => (
              <span key={i} className={`${styles.dot} ${i === currentIndex ? styles.dotActive : ''}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
