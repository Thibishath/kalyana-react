// ServiceCard.jsx
import React, { useState } from 'react';
import styles from './ServiceCard.module.css';

export function ServiceCard({ service, showToast }) {
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={styles.card}>
      <div className={styles.icon}>{service.icon}</div>
      <div className={styles.name}>{service.name}</div>
      <p className={styles.desc}>{service.desc}</p>
      <div className={styles.packages}>
        {service.packages.map((pkg, i) => (
          <div key={i} className={`${styles.pkgRow} ${selectedPkg === i ? styles.pkgSelected : ''}`} onClick={() => setSelectedPkg(i)}>
            <span className={styles.pkgName}>{pkg.name}</span>
            <span className={styles.pkgPrice}>{pkg.price}</span>
          </div>
        ))}
      </div>
      {selectedPkg !== null && (
        <button className={styles.addBtn} onClick={() => { showToast('✓ ' + service.packages[selectedPkg].name + ' added to booking'); setSelectedPkg(null); }}>
          Add to Booking →
        </button>
      )}
    </div>
  );
}

export default ServiceCard;
