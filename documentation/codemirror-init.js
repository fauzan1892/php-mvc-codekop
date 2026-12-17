(() => {
    'use strict';

    if (typeof window.CodeMirror !== 'function') return;

    const detectMode = (source) => {
        const code = source.trimStart();
        if (/^(?:SELECT|INSERT|UPDATE|DELETE|CREATE TABLE)\b/im.test(code)) return 'text/x-sql';
        if (/^(?:#!.*(?:bash|sh)|(?:sudo |composer |php |npm |systemctl |docker |curl |mkdir |chmod |chown ))/m.test(code)) {
            return 'shell';
        }
        if (/^<\?php\b/.test(code)) return 'application/x-httpd-php';
        if (/(?:declare\s*\(strict_types|namespace\s+[\w\\]+|use\s+(?:App|System|PDO|DateTime)\\|(?:final\s+)?class\s+\w+|(?:public|protected|private|static)\s+(?:function|readonly|int|string|array|bool)|function\s+\w+\s*\(|Route::(?:get|post|group)|\$this->|\$[a-zA-Z_]\w*\s*(?:=|->|::|\[))/m.test(code)) {
            return 'application/x-httpd-php-open';
        }
        if (/^(?:const |let |var |function |document\.|window\.)/m.test(code)) return 'javascript';
        if (/^(?:@media|:root|[.#][a-z][\w-]*\s*\{)/im.test(code)) return 'css';
        if (/^<(?:VirtualHost|Directory|\?xml)\b/.test(code)) return 'xml';
        return 'text/plain';
    };

    document.querySelectorAll('.docs-content pre > code').forEach((code) => {
        const pre = code.parentElement;
        const source = code.textContent || '';
        const textarea = document.createElement('textarea');
        textarea.value = source;
        pre.replaceWith(textarea);

        const editor = window.CodeMirror.fromTextArea(textarea, {
            mode: detectMode(source),
            theme: 'docs-dark',
            lineNumbers: source.split('\n').length > 2,
            readOnly: true,
            lineWrapping: false,
            viewportMargin: Infinity,
        });
        editor.setSize(null, 'auto');
        editor.refresh();
        editor.getWrapperElement().setAttribute('aria-label', 'Contoh kode');
    });
})();
