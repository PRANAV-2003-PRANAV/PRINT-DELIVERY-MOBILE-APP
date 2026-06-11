import styles from './HeroBanner.module.css';
import { BikeDeliveryIllustration, PercentIcon, PackageIcon, TruckIcon } from './IllustrationSvgs';
import heroImg from '../assets/hero.png';

export default function HeroBanner({ onPromoTrigger }) {
  return (
    <div className={styles.heroContainer}>
      {/* Floating 3D Hero Shape Background */}
      <img src={heroImg} alt="" className={styles.heroBackgroundShape} />

      <div className={styles.tagline}>
        Tap. Print. <span className={styles.accentText}>Deliver.</span>
      </div>

      {/* Floating Hanging Sign Boards */}
      <div className={styles.badgesWrapper}>

        {/* Badge 1: 5 Pages Free */}
        <div
          className={`${styles.hangingBadge} ${styles.badgeLeft} ${styles.clickable}`}
          onClick={() => onPromoTrigger('5 Pages Free Coupon Active: Use Code FREE5')}
        >
          <div className={styles.string}></div>
          <div className={styles.badgeContent}>
            <span className={styles.iconCircle}>
              <PercentIcon />
            </span>
            <span className={styles.badgeText}>5 Pages Free</span>
          </div>
        </div>

        {/* Badge 2: Zero Handling */}
        <div
          className={`${styles.hangingBadge} ${styles.badgeRight} ${styles.clickable}`}
          onClick={() => onPromoTrigger('Zero Handling Fee applied automatically')}
        >
          <div className={styles.string}></div>
          <div className={styles.badgeContent}>
            <span className={styles.iconCircle}>
              <PackageIcon />
            </span>
            <span className={styles.badgeText}>Zero Handling</span>
          </div>
        </div>

        {/* Badge 3: Free Delivery */}
        <div
          className={`${styles.hangingBadge} ${styles.badgeBottom} ${styles.clickable}`}
          onClick={() => onPromoTrigger('Free Delivery active for all student orders')}
        >
          <div className={styles.string}></div>
          <div className={styles.badgeContent}>
            <span className={styles.iconCircle}>
              <TruckIcon />
            </span>
            <span className={styles.badgeText}>Free Delivery</span>
          </div>
        </div>
      </div>

      {/* Aspirra Print Circular Badge */}
      <div
        className={`${styles.circularBadge} ${styles.clickable}`}
        onClick={() => onPromoTrigger('Aspirra Delivery Express: Average delivery time 35 mins')}
      >
        <svg viewBox="0 0 100 100" className={styles.circularText}>
          <path
            id="curve"
            d="M 12,50 A 38,38 0 1,1 88,50"
            fill="none"
          />
          <text className={styles.curvedTextContent}>
            <textPath href="#curve" startOffset="50%" textAnchor="middle">
              Aspirra print
            </textPath>
          </text>
        </svg>
        <div className={styles.riderContainer}>
          <BikeDeliveryIllustration />
        </div>
      </div>
    </div>
  );
}
