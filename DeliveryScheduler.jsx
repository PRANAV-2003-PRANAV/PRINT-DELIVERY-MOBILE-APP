import React, { useState } from 'react';
import styles from './DeliveryScheduler.module.css';
import { Zap, Clock } from 'lucide-react';

const LightningIcon = () => <Zap  size={15} fill="currentColor" className={styles.tabIcon} />;
const ClockIcon     = () => <Clock size={15} className={styles.tabIcon} />;

export default function DeliveryScheduler({ schedule, onScheduleChange }) {
  const [selectedDate, setSelectedDate] = useState('today');
  const [selectedTime, setSelectedTime] = useState('slot1');

  const dates = [
    { id: 'today', day: 'Today', date: '29 Apr' },
    { id: 'tomorrow', day: 'Tomorrow', date: '30 Apr' },
    { id: 'friday', day: 'Friday', date: '1 May' }
  ];

  const times = [
    { id: 'slot1', label: '1:00 PM - 2:00 PM' },
    { id: 'slot2', label: '2:00 PM - 3:00 PM' },
    { id: 'slot3', label: '3:00 PM - 4:00 PM' }
  ];

  const handleTabChange = (mode) => {
    onScheduleChange({
      ...schedule,
      mode,
      // Clear or set default details when switching
      date: mode === 'later' ? dates.find(d => d.id === selectedDate) : null,
      time: mode === 'later' ? times.find(t => t.id === selectedTime) : null
    });
  };

  const handleDateSelect = (dateId) => {
    setSelectedDate(dateId);
    const dateObj = dates.find(d => d.id === dateId);
    onScheduleChange({
      ...schedule,
      date: dateObj
    });
  };

  const handleTimeSelect = (timeId) => {
    setSelectedTime(timeId);
    const timeObj = times.find(t => t.id === timeId);
    onScheduleChange({
      ...schedule,
      time: timeObj
    });
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.heading}>Delivery Time</h3>
      
      {/* Scheduler Tabs */}
      <div className={styles.tabsWrapper}>
        <button 
          className={`${styles.tabBtn} ${schedule.mode === 'now' ? styles.tabBtnActiveNow : ''}`}
          onClick={() => handleTabChange('now')}
        >
          <LightningIcon />
          <span>Now</span>
        </button>
        
        <button 
          className={`${styles.tabBtn} ${schedule.mode === 'later' ? styles.tabBtnActiveLater : ''}`}
          onClick={() => handleTabChange('later')}
        >
          <ClockIcon />
          <span>Schedule Later</span>
        </button>
      </div>

      {/* Date & Time selection (Visible only when Schedule Later is active) */}
      {schedule.mode === 'later' && (
        <div className={styles.schedulerPanel}>
          {/* Date Chips */}
          <div className={styles.dateChipsRow}>
            {dates.map((d) => (
              <button
                key={d.id}
                className={`${styles.dateChip} ${selectedDate === d.id ? styles.dateChipSelected : ''}`}
                onClick={() => handleDateSelect(d.id)}
              >
                <span className={styles.chipDay}>{d.day}</span>
                <span className={styles.chipDateVal}>{d.date}</span>
              </button>
            ))}
          </div>

          {/* Time Window Chips */}
          <div className={styles.timeChipsRow}>
            {times.map((t) => (
              <button
                key={t.id}
                className={`${styles.timeChip} ${selectedTime === t.id ? styles.timeChipSelected : ''}`}
                onClick={() => handleTimeSelect(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
