// AvailabilityCalendar.jsx
import React, { useState } from 'react';
import styles from './Calendar.module.css';

export default function AvailabilityCalendar({ halls, onBook }) {
  const [selectedHall, setSelectedHall] = useState(halls[0]);
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);

  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DAYS = ['S','M','T','W','T','F','S'];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const changeMonth = (dir) => {
    let m = month + dir, y = year;
    if (m < 0) { m = 11; y--; }
    if (m > 11) { m = 0; y++; }
    setMonth(m); setYear(y); setSelectedDate(null);
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.left}>
        <div className={styles.venueSelect}>
          <label>Select Venue</label>
          <select value={selectedHall.id} onChange={e => { setSelectedHall(halls.find(h => h.id === parseInt(e.target.value))); setSelectedDate(null); }}>
            {halls.map(h => <option key={h.id} value={h.id}>{h.name} — {h.location}</option>)}
          </select>
        </div>
        <div className={styles.calendar}>
          <div className={styles.calHeader}>
            <span className={styles.calMonth}>{MONTHS[month]} {year}</span>
            <div>
              <button onClick={() => changeMonth(-1)}>‹</button>
              <button onClick={() => changeMonth(1)}>›</button>
            </div>
          </div>
          <div className={styles.calGrid}>
            {DAYS.map(d => <div key={d} className={styles.dayHeader}>{d}</div>)}
            {Array(firstDay).fill(null).map((_, i) => <div key={'e' + i} />)}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(d => {
              const booked = selectedHall.bookedDates.includes(d);
              const sel = selectedDate === d;
              return (
                <div key={d} className={`${styles.day} ${booked ? styles.booked : sel ? styles.selected : styles.available}`}
                  onClick={() => !booked && setSelectedDate(d)}>{d}</div>
              );
            })}
          </div>
          <div className={styles.legend}>
            <span><span className={styles.dot} style={{ background: 'var(--gold)' }} />Selected</span>
            <span><span className={styles.dot} style={{ background: '#F5E6E6', border: '1px solid #C0392B' }} />Booked</span>
            <span><span className={styles.dot} style={{ background: 'var(--cream-dark)' }} />Available</span>
          </div>
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.infoCard}>
          <h3>Selected Date Info</h3>
          {selectedDate ? (
            <>
              <p><strong>{selectedDate} {MONTHS[month]} {year}</strong> is available for {selectedHall.name}.</p>
              <button className={styles.bookDateBtn} onClick={() => onBook(selectedHall)}>View Full Details & Book →</button>
            </>
          ) : (
            <p>Click an available date to see details and proceed to booking.</p>
          )}
        </div>
      </div>
    </div>
  );
}
