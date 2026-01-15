import { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Copy, Check, RotateCcw } from 'lucide-react';
import '../components.css';


export function CodeEditor({ code, onScanAgain }) {
    const [copied, setCopied] = useState(false);
    const [language, setLanguage] = useState('javascript'); // Default language

    // Auto-detect language from code content
    useEffect(() => {
        const detectLanguage = () => {
            if (code.includes('import') && code.includes('from')) return 'javascript';
            if (code.includes('def ') || code.includes('import ')) return 'python';
            if (code.includes('class') && code.includes('{')) return 'java';
            if (code.includes('#include')) return 'cpp';
            if (code.includes('<!DOCTYPE') || code.includes('<html')) return 'html';
            if (code.includes('function') || code.includes('const ') || code.includes('let ')) return 'javascript';
            return 'plaintext';
        };
        setLanguage(detectLanguage());
    }, [code]);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="code-editor-card">
            <div className="code-editor-header">
                <h3 className="card-title">Detected Code</h3>
                <div className="code-editor-actions">
                    <button onClick={handleCopy} className="btn btn-outline btn-sm">
                        {copied ? (
                            <>
                                <Check size={16} />
                                Copied!
                            </>
                        ) : (
                            <>
                                <Copy size={16} />
                                Copy
                            </>
                        )}
                    </button>
                    <button onClick={onScanAgain} className="btn btn-secondary btn-sm">
                        <RotateCcw size={16} />
                        Scan Again
                    </button>
                </div>
            </div>
            <div className="monaco-container">
                <Editor
                    height="400px"
                    language={language}
                    value={code}
                    theme="vs-dark"
                    loading={
                        <textarea
                            style={{
                                width: '100%',
                                height: '400px',
                                backgroundColor: '#1e1e1e',
                                color: '#d4d4d4',
                                fontFamily: 'Consolas, "Courier New", monospace',
                                fontSize: '14px',
                                padding: '16px',
                                border: 'none',
                                resize: 'none',
                                outline: 'none'
                            }}
                            value={code}
                            readOnly
                        />
                    }
                    options={{
                        readOnly: true,
                        minimap: { enabled: false },
                        fontSize: 14,
                        lineNumbers: 'on',
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        wordWrap: 'on',
                        padding: { top: 16, bottom: 16 }
                    }}
                />
            </div>
        </div>
    );
}
