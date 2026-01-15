// Content script for YouTube pages - Injects sidebar UI
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import App from './App.jsx';
import './index.css';

// Create sidebar container
function createSidebar() {
    // Check if sidebar already exists
    if (document.getElementById('code-detector-sidebar')) {
        return;
    }

    // Create sidebar container
    const sidebar = document.createElement('div');
    sidebar.id = 'code-detector-sidebar';
    sidebar.style.cssText = `
        position: fixed;
        top: 0;
        right: 0;
        width: 400px;
        height: 100vh;
        background: #0d0d0d;
        border-left: 2px solid #333;
        z-index: 9999;
        overflow-y: auto;
        box-shadow: -4px 0 12px rgba(0, 0, 0, 0.5);
        transition: transform 0.3s ease;
    `;

    // Create toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.id = 'code-detector-toggle';
    toggleBtn.innerHTML = '&lt;&lt;';
    toggleBtn.style.cssText = `
        position: fixed;
        top: 50%;
        right: 400px;
        transform: translateY(-50%);
        width: 30px;
        height: 60px;
        background: #1a1a1a;
        border: 2px solid #333;
        border-right: none;
        border-radius: 8px 0 0 8px;
        color: #e0e0e0;
        cursor: pointer;
        z-index: 10000;
        font-size: 16px;
        font-weight: bold;
        transition: all 0.3s ease;
    `;

    let isCollapsed = false;
    toggleBtn.addEventListener('click', () => {
        isCollapsed = !isCollapsed;
        if (isCollapsed) {
            sidebar.style.transform = 'translateX(400px)';
            toggleBtn.style.right = '0px';
            toggleBtn.innerHTML = '&gt;&gt;';
        } else {
            sidebar.style.transform = 'translateX(0)';
            toggleBtn.style.right = '400px';
            toggleBtn.innerHTML = '&lt;&lt;';
        }
    });

    // Create root div for React
    const root = document.createElement('div');
    root.id = 'code-detector-root';
    sidebar.appendChild(root);

    // Append to body
    document.body.appendChild(sidebar);
    document.body.appendChild(toggleBtn);

    // Render React app
    const reactRoot = createRoot(root);
    reactRoot.render(
        <StrictMode>
            <App />
        </StrictMode>
    );
}

// Initialize when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createSidebar);
} else {
    createSidebar();
}

// Also listen for YouTube's dynamic page changes
let lastUrl = location.href;
new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
        lastUrl = url;
        // Recreate sidebar on navigation
        setTimeout(createSidebar, 1000);
    }
}).observe(document, { subtree: true, childList: true });
