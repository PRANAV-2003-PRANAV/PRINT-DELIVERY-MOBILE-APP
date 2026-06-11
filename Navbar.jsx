import React, { useState, useRef, useEffect } from 'react';
import styles from './Navbar.module.css';
import avatarImg from '../assets/avatar.png';
import { MapPinIcon, ChevronDownIcon, BellIcon } from './IllustrationSvgs';

export default function Navbar({ currentLocation, onLocationChange }) {
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const locations = ['Chennai', 'Bangalore', 'Mumbai', 'Delhi', 'Kolkata', 'Hyderabad'];

  const notifications = [
    { id: 1, text: 'Your order ASP-4927 has been printed.', time: '2 mins ago', unread: true },
    { id: 2, text: '5 free pages discount applied successfully.', time: '10 mins ago', unread: false },
    { id: 3, text: 'Courier partner assigned for Chennai route.', time: '1 hr ago', unread: false }
  ];

  // Close dropdowns on clicking outside
  const locationRef = useRef(null);
  const bellRef = useRef(null);
  const avatarRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setShowLocationDropdown(false);
      }
      if (bellRef.current && !bellRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (avatarRef.current && !avatarRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className={styles.navbar}>
      {/* Location Selector */}
      <div 
        className={styles.locationContainer} 
        onClick={() => setShowLocationDropdown(!showLocationDropdown)}
        ref={locationRef}
      >
        <MapPinIcon size={16} color="#fff" />
        <div className={styles.textContainer}>
          <div className={styles.labelRow}>
            <span className={styles.locationLabel}>Current Location</span>
            <ChevronDownIcon size={12} color="rgba(255,255,255,0.8)" />
          </div>
          <span className={styles.cityName}>{currentLocation}</span>
        </div>

        {showLocationDropdown && (
          <div className={styles.dropdownMenu}>
            {locations.map((loc) => (
              <button 
                key={loc} 
                className={`${styles.dropdownItem} ${currentLocation === loc ? styles.dropdownItemActive : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onLocationChange(loc);
                  setShowLocationDropdown(false);
                }}
              >
                {loc}
              </button>
            ))}
          </div>
        )}
      </div>
      
      {/* Header Actions */}
      <div className={styles.actionsContainer}>
        {/* Notifications Bell */}
        <div className={styles.bellWrapper} ref={bellRef}>
          <button 
            className={styles.bellButton} 
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Notifications"
          >
            <BellIcon />
            <span className={styles.bellBadge}></span>
          </button>

          {showNotifications && (
            <div className={styles.notificationsPanel}>
              <div className={styles.panelHeader}>
                <h4>Notifications</h4>
                <button className={styles.clearBtn}>Mark read</button>
              </div>
              <div className={styles.panelList}>
                {notifications.map((n) => (
                  <div key={n.id} className={`${styles.notiItem} ${n.unread ? styles.notiUnread : ''}`}>
                    <p className={styles.notiText}>{n.text}</p>
                    <span className={styles.notiTime}>{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar */}
        <div className={styles.avatarRefWrapper} ref={avatarRef}>
          <div 
            className={styles.avatarWrapper}
            onClick={() => setShowProfile(!showProfile)}
          >
            <img 
              src={avatarImg} 
              alt="Profile Avatar" 
              className={styles.avatarImg}
            />
          </div>

          {showProfile && (
            <div className={styles.profileCard}>
              <div className={styles.profileHeader}>
                <div className={styles.profileAvatarLarge}>
                  <img src={avatarImg} alt="Large Avatar" />
                </div>
                <div>
                  <h4 className={styles.profileName}>Aria Sharma</h4>
                  <span className={styles.profileTag}>Student Account</span>
                </div>
              </div>
              <div className={styles.profileStats}>
                <div className={styles.statItem}>
                  <span className={styles.statVal}>₹50</span>
                  <span className={styles.statLabel}>Credits</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statVal}>12</span>
                  <span className={styles.statLabel}>Orders</span>
                </div>
              </div>
              <div className={styles.profileActions}>
                <button className={styles.profileBtn}>My Prints</button>
                <button className={styles.profileBtn}>Settings</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
