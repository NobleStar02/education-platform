import { useEffect } from 'react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css'; // Dark theme
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-markup'; // HTML
import './CodeBlock.css';

const CodeBlock = ({ code, language = 'javascript' }) => {
    useEffect(() => {
        Prism.highlightAll();
    }, [code, language]);

    return (
        <div className="code-block-wrapper">
            <div className="code-header">
                <span className="language-badge">{language.toUpperCase()}</span>
                <div className="window-controls">
                    <span className="control red"></span>
                    <span className="control yellow"></span>
                    <span className="control green"></span>
                </div>
            </div>
            <pre className="code-pre">
                <code className={`language-${language}`}>
                    {code}
                </code>
            </pre>
        </div>
    );
};

export default CodeBlock;
