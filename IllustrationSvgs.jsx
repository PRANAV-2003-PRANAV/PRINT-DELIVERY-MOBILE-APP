import {
  ChevronDown,
  X,
  ChevronRight,
  ArrowLeft,
  CreditCard,
  Plus,
  Minus,
  Zap,
  Clock,
  Upload,
} from 'lucide-react';

// Import Figma PNG assets
import locImg from '../assets/loc.png';
import bellImg from '../assets/bell.png';
import aImg from '../assets/a.png';
import cImg from '../assets/c.png';
import arrImg from '../assets/arr.png';
import dImg from '../assets/d.png';
import rImg from '../assets/r.png';
import bulbImg from '../assets/bulb.png';
import qImg from '../assets/q.png';
import imageImg from '../assets/image.png';
import docImg from '../assets/doc.png';
import passImg from '../assets/pass.png';
import aspImg from '../assets/asp.png';
import printImg from '../assets/print.png';
import crossImg from '../assets/cross.png';
import pdfImg from '../assets/pdf.png';


// ─── Custom PNG Icon Wrappers with consistent sizing ───────────────────────────

export const MapPinIcon      = ({ size = 16, ...p }) => <img src={locImg} alt="Pin" style={{ width: size, height: size, objectFit: 'contain', filter: 'brightness(0) invert(1)' }} {...p} />;
export const ChevronDownIcon = ({ size = 12, ...p }) => <ChevronDown size={size} {...p} />;
export const BellIcon        = ({ size = 20, ...p }) => <img src={bellImg} alt="Bell" style={{ width: size, height: size, objectFit: 'contain' }} {...p} />;
export const DeleteIcon      = ({ size = 11, ...p }) => <img src={crossImg} alt="Delete" style={{ width: size, height: size, objectFit: 'contain' }} {...p} />;
export const ChevronRightIcon= ({ size = 16, ...p }) => <ChevronRight size={size} {...p} />;
export const BackArrowIcon   = ({ size = 20, ...p }) => <ArrowLeft   size={size} {...p} />;
export const CheckCircleIcon = ({ size = 20, ...p }) => <img src={arrImg} alt="Check" style={{ width: size, height: size, objectFit: 'contain' }} {...p} />;
export const DocumentIcon    = ({ size = 18, ...p }) => <img src={aImg} alt="Doc" style={{ width: size, height: size, objectFit: 'contain' }} {...p} />;
export const UserIcon        = ({ size = 18, ...p }) => <img src={cImg} alt="User" style={{ width: size, height: size, objectFit: 'contain' }} {...p} />;
export const PhotoIcon       = ({ size = 18, ...p }) => <img src={cImg} alt="Photo" style={{ width: size, height: size, objectFit: 'contain' }} {...p} />;
export const CardPayIcon     = ({ size = 18, ...p }) => <CreditCard  size={size} {...p} />;
export const PlusIcon        = ({ size = 14, ...p }) => <Plus        size={size} {...p} />;
export const MinusIcon       = ({ size = 14, ...p }) => <Minus       size={size} {...p} />;
export const ZapIcon         = ({ size = 15, ...p }) => <Zap         size={size} {...p} />;
export const ClockIcon       = ({ size = 15, ...p }) => <Clock       size={size} {...p} />;
export const UploadIcon      = ({ size = 26, ...p }) => <Upload      size={size} {...p} />;

export const PercentIcon     = ({ size = 22, ...p }) => <img src={dImg} alt="Discount" style={{ width: size, height: size, objectFit: 'cover', borderRadius: '6px' }} {...p} />;
export const PackageIcon     = ({ size = 22, ...p }) => <img src={rImg} alt="Zero Handling" style={{ width: size, height: size, objectFit: 'cover', borderRadius: '6px' }} {...p} />;
export const TruckIcon       = ({ size = 22, ...p }) => <img src={dImg} alt="Free Delivery" style={{ width: size, height: size, objectFit: 'cover', borderRadius: '6px' }} {...p} />;

// ─── FilePdfIcon (custom — no Lucide equivalent) ─────────────────────────────
export const FilePdfIcon = () => (
  <img src={pdfImg} alt="PDF" style={{ width: '44px', height: '52px', objectFit: 'contain' }} />
);

// ─── HandBoxIcon (zero-handling badge) ───────────────────────────────────────
export const HandBoxIcon = ({ size = 9 }) => (
  <img src={rImg} alt="Handling" style={{ width: size, height: size, objectFit: 'contain' }} />
);

// ─── BIKE DELIVERY ILLUSTRATION (Hero Rider) ─────────────────────────────────
export const BikeDeliveryIllustration = () => (
  <img src={imageImg} alt="Delivery Rider" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
);

// ─── DOCUMENTS CARD ILLUSTRATION ─────────────────────────────────────────────
export const DocumentIllustration = () => (
  <img src={docImg} alt="Document Printing" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
);

// ─── PASSPORT PHOTOS CARD ILLUSTRATION ───────────────────────────────────────
export const PassportIllustration = () => (
  <img src={passImg} alt="Passport Photos" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
);

// ─── PHOTO PRINTS CARD ILLUSTRATION ──────────────────────────────────────────
export const PhotoPrintIllustration = () => (
  <img src={printImg} alt="Photo Prints" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
);

// ─── WHY CHOOSE US COMPOSITE ILLUSTRATION ────────────────────────────────────
export const WhyChooseUsIllustration = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '90px' }}>
    {/* Main Copier and Lady */}
    <img
      src={aspImg}
      alt="Photocopier and Worker"
      style={{
        width: '85px',
        height: '85px',
        objectFit: 'contain',
        position: 'absolute',
        bottom: 0,
        right: '10px'
      }}
    />
    {/* Question chat bubble left-middle (next to lady's head) */}
    <img
      src={qImg}
      alt="Question Bubbles"
      style={{
        width: '22px',
        height: '22px',
        objectFit: 'contain',
        position: 'absolute',
        top: '22px',
        left: '10px'
      }}
    />
    {/* Idea bulb top-right (right side of copier) */}
    <img
      src={bulbImg}
      alt="Idea Bulb"
      style={{
        width: '18px',
        height: '18px',
        objectFit: 'contain',
        position: 'absolute',
        top: '28px',
        right: '0px'
      }}
    />
    {/* Mini delivery rider top-right (scooter rider, above copier) */}
    <img
      src={imageImg}
      alt="Delivery"
      style={{
        width: '30px',
        height: '18px',
        objectFit: 'contain',
        position: 'absolute',
        top: '4px',
        right: '25px'
      }}
    />
  </div>
);


