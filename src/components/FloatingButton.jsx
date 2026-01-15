import { useState } from 'react';
import { Code2, X } from 'lucide-react';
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
        <Code2 size={24} />
      )}

      {!isOpen && isHovered && (
        <div className="floating-button-tooltip">
          Code Detector
        </div>
      )}
    </button>
  );
}
