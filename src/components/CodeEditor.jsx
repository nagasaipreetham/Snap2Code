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
                    defaultLanguage="javascript"
                    language={language}
                    value={code}
                    theme="custom-dark"
                    beforeMount={(monaco) => {
                        monaco.editor.defineTheme('custom-dark', {
                            base: 'vs-dark',
                            inherit: true,
                            rules: [
                                { token: 'keyword', foreground: '569CD6' }, // Blue
                                { token: 'identifier', foreground: '9CDCFE' }, // Light Blue
                                { token: 'type', foreground: '4EC9B0' }, // Teal
                                { token: 'string', foreground: 'CE9178' }, // Orange
                                { token: 'number', foreground: 'B5CEA8' }, // Green-hued
                                { token: 'comment', foreground: '6A9955' }, // Green
                                { token: 'delimiter', foreground: 'd4d4d4' },
                            ],
                            colors: {
                                'editor.background': '#0e0e0e',
                                'editor.foreground': '#d4d4d4',
                                'editor.lineHighlightBackground': '#181818', // Subtle highlight
                                'editorLineNumber.foreground': '#858585',
                                'editorIndentGuide.background': '#333333',
                                'editorIndentGuide.activeBackground': '#569cd6',
                                'editorBracketMatch.background': '#0d0d0d00', // Transparent
                                'editorBracketMatch.border': '#569cd6', // Blue border
                            }
                        });
                    }}
                    onMount={(editor, monaco) => {
                        monaco.editor.setTheme('custom-dark');
                    }}
                    loading={
                        <textarea
                            style={{
                                width: '100%',
                                height: '400px',
                                backgroundColor: '#0e0e0e',
                                color: '#d4d4d4',
                                fontFamily: 'Consolas, "Courier New", monospace',
                                fontSize: '15px',
                                padding: '20px',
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
                        fontSize: 15,
                        fontFamily: 'Consolas, "Courier New", monospace',
                        lineNumbers: 'on',
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        wordWrap: 'on',
                        padding: { top: 20, bottom: 20 },
                        bracketPairColorization: {
                            enabled: true,
                        },
                        guides: {
                            bracketPairs: true,
                            indentation: true
                        },
                        renderLineHighlight: 'none',
                        smoothScrolling: true,
                        cursorBlinking: 'smooth',
                        cursorSmoothCaretAnimation: 'on'
                    }}
                />
            </div>
        </div>
    );
}
