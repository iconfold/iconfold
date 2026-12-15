import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyToClipboard } from '../../utils/clipboard';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  onCopySuccess?: (label: string) => void;
  maxHeightClass?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'tsx',
  filename,
  onCopySuccess,
  maxHeightClass = 'max-h-[340px]',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (ok) {
      setCopied(true);
      onCopySuccess?.(filename ?? language.toUpperCase());
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="rounded-[22px] bg-[var(--surface)] overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[var(--surface-secondary)]/70">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-xs font-medium text-[var(--fg-secondary)] truncate">
            {filename ?? language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${filename ?? language} code`}
          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[var(--surface-secondary)] px-3.5 text-[13px] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--border)]/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          {copied ? (
            <>
              <Check size={13} className="text-[var(--success)]" aria-hidden="true" />
              <span className="font-semibold text-[var(--fg)]">Copied</span>
            </>
          ) : (
            <>
              <Copy size={13} aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className={`overflow-auto p-4 ${maxHeightClass}`}>
        <pre className="font-mono text-[13px] leading-[1.6] text-[var(--fg)] m-0">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
};
