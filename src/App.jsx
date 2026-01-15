import { useState } from 'react';
import { CodeEditor } from './components/CodeEditor';
import { ScreenshotCapture } from './components/ScreenshotCapture';
import { GeminiService } from './services/GeminiService';
import './App.css';

function App() {
  const [isCapturing, setIsCapturing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [detectedCode, setDetectedCode] = useState(null);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState('');

  const handleScanClick = () => {
    setIsCapturing(true);
    setError(null);
  };

  const handleScreenshotCapture = async (imageData) => {
    console.log('Screenshot captured, starting processing...');
    setIsCapturing(false);
    setIsProcessing(true);
    setProgress('Analyzing image with AI...');
    setError(null);

    try {
      // Send image directly to Gemini API for code detection
      console.log('Sending image to Gemini API, image size:', imageData.length);
      const code = await GeminiService.detectCodeFromImage(imageData);
      console.log('Gemini response received:', code?.substring(0, 100));

      if (!code || code.trim().length === 0 || code === 'No code detected') {
        throw new Error('No code detected in the image. Try selecting an area with visible code.');
      }

      setDetectedCode(code);
      setProgress('');
      console.log('Success! Code detected and displayed.');
    } catch (err) {
      console.error('Processing error:', err);
      const errorMessage = err.message || 'An unknown error occurred';
      setError(errorMessage);
      setProgress('');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleScreenshotCancel = () => {
    setIsCapturing(false);
  };

  const handleScanAgain = () => {
    setDetectedCode(null);
    setError(null);
  };

  return (
    <div className="app">
      <div className="header">
        <h1>Code Detector</h1>
        <p className="subtitle">Capture and scan code from screen</p>
      </div>

      {!detectedCode && !isProcessing && (
        <div className="scan-section">
          <button
            onClick={handleScanClick}
            disabled={isCapturing}
            className="scan-btn"
          >
            {isCapturing ? 'Select Area...' : '📸 Capture Screenshot'}
          </button>

          {error && (
            <div className="error-message">
              <p>⚠ {error}</p>
              <p style={{ fontSize: '11px', marginTop: '8px', color: '#999' }}>
                Press F12 and check the Console tab for detailed error logs
              </p>
            </div>
          )}
        </div>
      )}

      {isProcessing && (
        <div className="scan-section">
          <div className="processing-indicator">
            <div className="spinner"></div>
            <p className="progress-text">{progress}</p>
          </div>
        </div>
      )}

      {detectedCode && (
        <CodeEditor code={detectedCode} onScanAgain={handleScanAgain} />
      )}

      {isCapturing && (
        <ScreenshotCapture
          onCapture={handleScreenshotCapture}
          onCancel={handleScreenshotCancel}
        />
      )}
    </div>
  );
}

export default App;
