import React from 'react';
import styles from './HallCard.module.css';

export default function HallCard({ hall, onClick, onBook }) {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.imgWrap}>
        <div className={styles.imgPlaceholder} style={{ background: `linear-gradient(135deg, ${hall.gradientFrom}, ${hall.gradientTo})` }}>
          <span>{hall.emoji}</span>
        </div>
        <div className={`${styles.badge} ${hall.badge === 'Available' ? styles.badgeGreen : ''}`}>{hall.badge}</div>
        <div className={styles.hoverHint}>View Full Details →</div>
      </div>
      <div className={styles.body}>
        <div className={styles.location}>📍 {hall.location}, Northern Province</div>
        <div className={styles.name}>{hall.name}</div>
        <p className={styles.desc}>{hall.desc}</p>
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <div className={styles.metaLabel}>Capacity</div>
            <div className={styles.metaVal}>Up to {hall.capacity.toLocaleString()}</div>
          </div>
          <div className={styles.metaItem}>
            <div className={styles.metaLabel}>Price</div>
            <div className={styles.price}>{hall.priceStr}</div>
          </div>
          <div className={styles.metaItem}>
            <div className={styles.metaLabel}>Rating</div>
            <div className={styles.rating}><span className={styles.stars}>★★★★★</span> {hall.rating} ({hall.reviews})</div>
          </div>
        </div>
      </div>
      <div className={styles.footer}>
        <button className={styles.btnView} onClick={onClick}>View Details</button>
        <button className={styles.btnBook} onClick={e => { e.stopPropagation(); onBook(hall); }}>Book Now →</button>
      </div>
    </div>
  );
}
