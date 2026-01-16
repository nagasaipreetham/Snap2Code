import { useState } from 'react';
import { X } from 'lucide-react';
import '../components.css';


export function FloatingButton({ onClick, isOpen }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`floating-button ${isOpen ? 'open' : ''}`}
      aria-label={isOpen ? "Close Code Detector" : "Open Code Detector"}
    >
      {isOpen ? (
        <X size={24} />
      ) : (
        <img
          src={chrome.runtime.getURL('icon.png')}
          alt="Code Detector"
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }}
        />
      )}

      {!isOpen && isHovered && (
        <div className="floating-button-tooltip">
          Code Detector
        </div>
      )}
    </button>
  );
}
