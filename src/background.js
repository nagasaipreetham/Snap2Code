console.log('Background script loaded');

// Handle messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('Background received message:', request.action);

    if (request.action === 'captureTab') {
        console.log('Capturing visible tab...');
        
        // Get the active tab first
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs.length === 0) {
                console.error('No active tab found');
                sendResponse({ error: 'No active tab found' });
                return;
            }

            const activeTab = tabs[0];
            console.log('Active tab found:', activeTab.id);

            // Capture the visible tab with proper window ID
            chrome.tabs.captureVisibleTab(activeTab.windowId, { format: 'png' }, (dataUrl) => {
                if (chrome.runtime.lastError) {
                    console.error('Capture error:', chrome.runtime.lastError);
                    sendResponse({ error: chrome.runtime.lastError.message });
                } else {
                    console.log('Tab captured successfully, data length:', dataUrl.length);
                    sendResponse({ dataUrl });
                }
            });
        });
        
        return true;
    }
});
