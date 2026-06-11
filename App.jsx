import React, { useState, useEffect, useRef } from 'react';
import { CreditCard } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ServiceCard from './components/ServiceCard';
import WhyChooseUs from './components/WhyChooseUs';
import PrintSetupHeader from './components/PrintSetupHeader';
import FilePreview from './components/FilePreview';
import PrintOptions from './components/PrintOptions';
import DeliveryScheduler from './components/DeliveryScheduler';
import AdditionalInstructions from './components/AdditionalInstructions';
import OrderSummary from './components/OrderSummary';

import { 
  DocumentIcon, 
  UserIcon, 
  PhotoIcon, 
  DocumentIllustration, 
  PassportIllustration, 
  PhotoPrintIllustration 
} from './components/IllustrationSvgs';

export default function App() {
  const [page, setPage] = useState('home');
  const [copies, setCopies] = useState(3);
  const [instructions, setInstructions] = useState('');
  const [currentLocation, setCurrentLocation] = useState('Chennai');
  const [promoToast, setPromoToast] = useState(null);
  
  // File queue management states
  const [files, setFiles] = useState([
    { id: 1, name: 'Distance Delivery.pdf', size: '53 KB', pages: 10, type: 'pdf' }
  ]);
  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const fileInputRef = useRef(null);

  const mockFileRepository = [
    { name: 'Semester_Thesis.pdf', size: '1.8 MB', pages: 20, type: 'pdf' },
    { name: 'Passport_Size.jpg', size: '640 KB', pages: 1, type: 'image' },
    { name: 'Flight_Itinerary.pdf', size: '120 KB', pages: 3, type: 'pdf' },
    { name: 'Resume_2026.docx', size: '42 KB', pages: 2, type: 'doc' },
    { name: 'Tax_Declaration.pdf', size: '280 KB', pages: 8, type: 'pdf' }
  ];

  const [options, setOptions] = useState({
    bothSides: false,
    color: 'bw',
    orientation: 'portrait',
    binding: 'spiral'
  });

  const [schedule, setSchedule] = useState({
    mode: 'later',
    date: { day: 'Today', date: '29 Apr' },
    time: { label: '1:00 PM - 2:00 PM' }
  });

  const [showPayOverlay, setShowPayOverlay] = useState(false);

  // Auto hide promo toast after 3 seconds
  useEffect(() => {
    if (promoToast) {
      const timer = setTimeout(() => {
        setPromoToast(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [promoToast]);

  const handleOptionChange = (key, value) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  const handlePromoTrigger = (message) => {
    setPromoToast(message);
  };

  const handleLocationChange = (loc) => {
    setCurrentLocation(loc);
    setPromoToast(`Location updated to ${loc}`);
  };

  const handleAddFile = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);
    if (selectedFiles.length > 0) {
      const newFiles = selectedFiles.map(file => {
        const sizeInKB = Math.round(file.size / 1024);
        const sizeStr = sizeInKB > 1024 ? `${(sizeInKB / 1024).toFixed(1)} MB` : `${sizeInKB} KB`;
        let type = 'doc';
        if (file.type.includes('image')) type = 'image';
        else if (file.type.includes('pdf')) type = 'pdf';

        return {
          id: Date.now() + Math.random(),
          name: file.name,
          size: sizeStr,
          pages: 1, // Mock value as calculating actual pages requires a library
          type: type
        };
      });

      setFiles(prev => [...prev, ...newFiles]);
      setActiveFileIndex(files.length + newFiles.length - 1);
      setPromoToast(`Added file: ${newFiles[0].name}`);
    }
    // Reset input so the same file can be added again if removed
    event.target.value = null;
  };

  const handleRemoveFile = (indexToRemove) => {
    if (files.length > 0) {
      const fileName = files[indexToRemove].name;
      setFiles(prev => prev.filter((_, idx) => idx !== indexToRemove));
      setActiveFileIndex(prev => Math.max(0, prev - 1));
      setPromoToast(`Removed file: ${fileName}`);
    }
  };

  const handleProceedToPay = () => {
    if (files.length === 0) {
      setPromoToast('Error: Please upload a file before checking out');
      return;
    }
    setShowPayOverlay(true);
  };


  return (
    <div className="app-viewport-wrapper">
      <div className="app-viewport-content">
        <input 
          type="file" 
          multiple
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          onChange={handleFileChange} 
        />
        {page === 'home' ? (
          <div>
            <Navbar 
              currentLocation={currentLocation} 
              onLocationChange={handleLocationChange} 
            />
            <HeroBanner onPromoTrigger={handlePromoTrigger} />
            
            <div style={{ padding: '0 16px 16px 16px' }}>
              <ServiceCard 
                title="Documents"
                description="B & W Color"
                formats={["PDF", "DOC", "JPG"]}
                buttonText="Upload Files"
                icon={DocumentIcon}
                illustration={DocumentIllustration}
                onClick={() => {
                  setOptions(prev => ({ ...prev, color: 'bw', binding: 'spiral' }));
                  setPage('setup');
                }}
              />

              <ServiceCard 
                title="Passport Photos"
                description="Studio Quality"
                formats={["4X6", "5X7 Sizes"]}
                buttonText="Order Photos"
                icon={UserIcon}
                illustration={PassportIllustration}
                onClick={() => {
                  setOptions(prev => ({ ...prev, color: 'color', binding: 'loose' }));
                  setPage('setup');
                }}
              />

              <ServiceCard 
                title="Photo Prints"
                description="Premium Paper"
                formats={["Glossy", "Matte"]}
                buttonText="Upload Photos"
                icon={PhotoIcon}
                illustration={PhotoPrintIllustration}
                onClick={() => {
                  setOptions(prev => ({ ...prev, color: 'color', binding: 'loose' }));
                  setPage('setup');
                }}
              />

              <WhyChooseUs />
            </div>
          </div>
        ) : (
          <div>
            <PrintSetupHeader onBack={() => setPage('home')} />
            
            <div style={{ padding: '16px' }}>
              <FilePreview 
                copies={copies} 
                onCopiesChange={setCopies}
                files={files}
                activeFileIndex={activeFileIndex}
                onActiveFileChange={setActiveFileIndex}
                onAddFile={handleAddFile}
                onRemoveFile={handleRemoveFile}
              />
              
              <PrintOptions 
                options={options} 
                onOptionChange={handleOptionChange} 
              />

              <DeliveryScheduler 
                schedule={schedule}
                onScheduleChange={setSchedule}
              />

              <AdditionalInstructions 
                value={instructions}
                onChange={setInstructions}
              />

              <OrderSummary 
                copies={copies}
                options={options}
                files={files}
                activeFileIndex={activeFileIndex}
              />

              {/* Bottom Checkout CTA Button */}
              <div style={{
                marginTop: '24px',
                display: 'flex',
                justifyContent: 'center'
              }}>
                <button 
                  onClick={handleProceedToPay}
                  style={{
                    backgroundColor: '#1B6B5A',
                    color: '#FFFFFF',
                    fontSize: '14px',
                    fontWeight: '700',
                    padding: '12px 28px',
                    borderRadius: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    boxShadow: '0 4px 14px rgba(27, 107, 90, 0.3)',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#124C3F'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1B6B5A'}
                >
                  <CreditCard size={18} style={{ marginRight: '8px' }} />
                  Proceed to Pay
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Notification Promo Toast */}
      {promoToast && (
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#111B18',
          color: '#FFFFFF',
          fontSize: '12px',
          fontWeight: '600',
          padding: '10px 18px',
          borderRadius: '20px',
          boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
          zIndex: 1000,
          border: '1px solid rgba(255, 255, 255, 0.1)',
          whiteSpace: 'nowrap',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          animation: 'slideDownFade 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          <span style={{ color: '#F5A623' }}>✦</span>
          {promoToast}
        </div>
      )}

      {/* Slide up Payment success modal drawer */}
      {showPayOverlay && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(14, 41, 35, 0.7)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'flex-end',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            width: '100%',
            borderTopLeftRadius: '28px',
            borderTopRightRadius: '28px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxShadow: '0 -8px 32px rgba(0, 0, 0, 0.25)',
            animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            textAlign: 'center'
          }}>
            <div style={{
              width: '40px',
              height: '4px',
              backgroundColor: '#CBD5E0',
              borderRadius: '2px',
              marginBottom: '16px'
            }}></div>
            
            {/* Green Success Checkmark */}
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: '#E6F4EA',
              color: '#137333',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontWeight: 'bold',
              marginBottom: '16px'
            }}>
              ✔
            </div>

            <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#111B18', marginBottom: '8px' }}>
              Order Placed Successfully!
            </h3>
            
            <p style={{ fontSize: '13px', color: '#586B66', marginBottom: '20px', lineHeight: '1.4' }}>
              Your print job has been configured. Delivery is scheduled for {schedule.mode === 'now' ? 'Express Delivery (Now)' : `${schedule.date?.day} (${schedule.date?.date}) at ${schedule.time?.label}`}.
            </p>

            <button 
              onClick={() => {
                setShowPayOverlay(false);
                setPage('home');
              }}
              style={{
                backgroundColor: '#1B6B5A',
                color: '#FFFFFF',
                fontSize: '13px',
                fontWeight: '700',
                padding: '12px 24px',
                borderRadius: '20px',
                width: '100%',
                boxShadow: '0 4px 10px rgba(27, 107, 90, 0.2)'
              }}
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Inline styles for basic keyframe animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes slideDownFade {
          from {
            opacity: 0;
            transform: translate(-50%, -10px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
      `}</style>
    </div>
  );
}
