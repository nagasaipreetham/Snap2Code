import { useState } from 'react';
import { CodeEditor } from './components/CodeEditor';
import { ScreenshotCapture } from './components/ScreenshotCapture';
import { GeminiService } from './services/GeminiService';
import { Camera, AlertCircle, Loader2 } from 'lucide-react';
import './components.css';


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
    <div className="app-container">
      {/* Header */}
      <div className="app-header">
        <h1>Code Detector</h1>
        <p>Capture and extract code from your screen</p>
      </div>

      {/* Main Content */}
      <div className="app-content">
        {!detectedCode && !isProcessing && (
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Start Scanning</h2>
              <p className="card-description">Click the button below to capture a screenshot</p>
            </div>
            <div className="card-content space-y-4">
              <button
                onClick={handleScanClick}
                disabled={isCapturing}
                className="btn btn-primary btn-lg w-full"
              >
                <Camera size={20} />
                {isCapturing ? 'Select Area...' : 'Capture Screenshot'}
              </button>

              {error && (
                <div className="error-box">
                  <div className="error-content">
                    <AlertCircle size={20} className="error-icon" />
                    <div>
                      <p className="error-text">{error}</p>
                      <p className="error-hint">
                        Press F12 and check the Console tab for detailed error logs
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {isProcessing && (
          <div className="card">
            <div className="card-content">
              <div className="loading-container">
                <div className="spinner"></div>
                <p className="loading-text">{progress}</p>
              </div>
            </div>
          </div>
        )}

        {detectedCode && (
          <CodeEditor code={detectedCode} onScanAgain={handleScanAgain} />
        )}
      </div>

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
