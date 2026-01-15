import { useState } from 'react';
import './CodeEditor.css';

export function CodeEditor({ code, onScanAgain }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="code-editor">
            <div className="editor-header">
                <h3>Detected Code</h3>
                <div className="header-actions">
                    <button onClick={handleCopy} className="copy-btn">
                        {copied ? '✓ Copied' : 'Copy'}
                    </button>
                    <button onClick={onScanAgain} className="scan-again-btn">
                        Scan Again
                    </button>
                </div>
            </div>
            <div className="code-content">
                <pre><code>{code}</code></pre>
            </div>
        </div>
    );
}
