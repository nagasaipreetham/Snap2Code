// Content script for web pages - Injects floating button and popup UI
import { createRoot } from 'react-dom/client';
import { StrictMode, useState } from 'react';
import App from './App.jsx';
import { FloatingButton } from './components/FloatingButton.jsx';
import './index.css';
import './components.css';

// Main component that manages the floating button and popup
function CodeDetectorWidget() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <FloatingButton onClick={() => setIsOpen(!isOpen)} isOpen={isOpen} />

            {/* Always render App to preserve state, just hide when closed */}
            <div className="popup-overlay" style={{ display: isOpen ? 'block' : 'none' }}>
                <div className="popup-container">
                    <App />
                </div>
            </div>
        </>
    );
}

// Create container for the widget
function initializeWidget() {
    // Check if widget already exists
    if (document.getElementById('code-detector-widget')) {
        return;
    }

    // Create widget container
    const widgetContainer = document.createElement('div');
    widgetContainer.id = 'code-detector-widget';
    document.body.appendChild(widgetContainer);

    // Render React app
    const reactRoot = createRoot(widgetContainer);
    reactRoot.render(
        <StrictMode>
            <CodeDetectorWidget />
        </StrictMode>
    );
}

// Initialize when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWidget);
} else {
    initializeWidget();
}

// Also listen for dynamic page changes (SPA navigation)
let lastUrl = location.href;
new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
        lastUrl = url;
        setTimeout(initializeWidget, 1000);
    }
}).observe(document, { subtree: true, childList: true });
