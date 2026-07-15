import React, { useState } from 'react';
import styles from './BookingModal.module.css';

export default function BookingModal({ hall, onClose, showToast }) {
  const [form, setForm] = useState({ bride: '', groom: '', phone: '', email: '', date: '', guests: '', notes: '' });
  const [confirmed, setConfirmed] = useState(false);
  const [refId, setRefId] = useState('');

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    if (!form.bride || !form.groom || !form.date) { showToast('Please fill in bride name, groom name, and date'); return; }
    const id = 'KAL-' + Math.random().toString(36).substr(2, 8).toUpperCase();
    setRefId(id);
    setConfirmed(true);
    showToast('🎊 Booking confirmed! Ref: ' + id);
  };

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div>
            <h2>{hall.name}</h2>
            <p>📍 {hall.location}, Northern Province</p>
          </div>
          <button className={styles.close} onClick={onClose}>✕</button>
        </div>
        <div className={styles.body}>
          {!confirmed ? (
            <>
              <div className={styles.grid}>
                {[['bride', "Bride's Name", 'text', 'Full name'], ['groom', "Groom's Name", 'text', 'Full name'], ['phone', 'Contact Phone', 'tel', '+94 77 XXX XXXX'], ['email', 'Email Address', 'email', 'your@email.com'], ['date', 'Wedding Date', 'date', ''], ['guests', 'Guest Count', 'number', 'Estimated guests']].map(([k, label, type, ph]) => (
                  <div key={k} className={styles.field}>
                    <label>{label}</label>
                    <input type={type} placeholder={ph} value={form[k]} onChange={set(k)} />
                  </div>
                ))}
                <div className={`${styles.field} ${styles.full}`}>
                  <label>Special Requests</label>
                  <textarea placeholder="Any special arrangements, dietary requirements..." value={form.notes} onChange={set('notes')} />
                </div>
              </div>
              <div className={styles.summary}>
                <div className={styles.sumRow}><span>Hall Rental</span><span>{hall.priceStr}</span></div>
                <div className={`${styles.sumRow} ${styles.sumTotal}`}><span>Estimated Total</span><span>{hall.priceStr}</span></div>
              </div>
            </>
          ) : (
            <div className={styles.confirmation}>
              <div className={styles.confIcon}>🎊</div>
              <h3>Booking Confirmed!</h3>
              <p>We'll contact you within 24 hours to confirm your reservation.</p>
              <div className={styles.confId}>REF: {refId}</div>
            </div>
          )}
        </div>
        <div className={styles.footer}>
          <button className={styles.btnCancel} onClick={onClose}>Cancel</button>
          {!confirmed && <button className={styles.btnConfirm} onClick={submit}>Confirm Booking</button>}
        </div>
      </div>
    </div>
  );
}
