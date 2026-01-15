import { useState, useRef, useEffect } from 'react';
import './ScreenshotCapture.css';

export function ScreenshotCapture({ onCapture, onCancel }) {
    const [isSelecting, setIsSelecting] = useState(false);
    const [selection, setSelection] = useState(null);
    const startPos = useRef(null);

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                onCancel();
            }
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [onCancel]);

    const handleMouseDown = (e) => {
        startPos.current = { x: e.clientX, y: e.clientY };
        setIsSelecting(true);
        setSelection({ x: e.clientX, y: e.clientY, width: 0, height: 0 });
    };

    const handleMouseMove = (e) => {
        if (!isSelecting || !startPos.current) return;

        const width = e.clientX - startPos.current.x;
        const height = e.clientY - startPos.current.y;

        setSelection({
            x: width < 0 ? e.clientX : startPos.current.x,
            y: height < 0 ? e.clientY : startPos.current.y,
            width: Math.abs(width),
            height: Math.abs(height)
        });
    };

    const handleMouseUp = async () => {
        if (!selection || selection.width < 10 || selection.height < 10) {
            setIsSelecting(false);
            return;
        }

        setIsSelecting(false);

        try {
            // Capture the entire visible tab
            const response = await new Promise((resolve, reject) => {
                chrome.runtime.sendMessage({ action: 'captureTab' }, (response) => {
                    if (response?.error) {
                        reject(new Error(response.error));
                    } else {
                        resolve(response);
                    }
                });
            });

            const screenshot = response.dataUrl;

            // Create canvas to crop the selected area
            const canvas = document.createElement('canvas');
            canvas.width = selection.width;
            canvas.height = selection.height;
            const ctx = canvas.getContext('2d');

            const img = new Image();
            img.src = screenshot;

            await new Promise((resolve, reject) => {
                img.onload = resolve;
                img.onerror = reject;
            });

            // Draw only the selected portion
            ctx.drawImage(
                img,
                selection.x,
                selection.y,
                selection.width,
                selection.height,
                0,
                0,
                selection.width,
                selection.height
            );

            const croppedImage = canvas.toDataURL('image/png');
            console.log('Screenshot captured and cropped, size:', croppedImage.length);
            onCapture(croppedImage);
        } catch (error) {
            console.error('Screenshot capture error:', error);
            alert('Failed to capture screenshot: ' + error.message);
            onCancel();
        }
    };

    return (
        <div
            className="screenshot-overlay"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
        >
            {selection && (
                <div
                    className="screenshot-selection"
                    style={{
                        left: `${selection.x}px`,
                        top: `${selection.y}px`,
                        width: `${selection.width}px`,
                        height: `${selection.height}px`
                    }}
                />
            )}
        </div>
    );
}
