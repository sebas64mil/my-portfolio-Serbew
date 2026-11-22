import React, { useState } from 'react';
import { copyToClipboard } from '../utils/storage';
import { FaCopy, FaCheck, FaTimes, FaCode } from 'react-icons/fa';

export default function SnippetModal({ isOpen, onClose, title, fileName, snippetCode }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = async () => {
    await copyToClipboard(snippetCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-mono text-xs">
      <div className="bg-[#0e0e13] border border-zinc-700 rounded-lg max-w-2xl w-full shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-2">
            <FaCode className="text-(--sketch-primary)" />
            <h3 className="font-bold text-zinc-100">{title || 'Fragmento de código'}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-white rounded"
          >
            <FaTimes size={13} />
          </button>
        </div>

        {/* Info */}
        <div className="px-5 pt-3 text-[11px] text-zinc-400">
          Pega este fragmento en tu archivo <code className="text-cyan-400">{fileName}</code>:
        </div>

        {/* Code container */}
        <div className="p-5">
          <div className="relative">
            <pre className="p-4 bg-black border border-zinc-800 rounded text-[11px] text-zinc-200 overflow-x-auto max-h-72 leading-relaxed select-all">
              {snippetCode}
            </pre>
          </div>
        </div>

        {/* Footer buttons */}
        <div className="px-5 py-3.5 border-t border-zinc-800 bg-black/40 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition-colors"
          >
            Cerrar
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className={`px-4 py-1.5 rounded border flex items-center gap-1.5 transition-colors font-bold ${
              copied
                ? 'border-emerald-500 bg-emerald-950/40 text-emerald-400'
                : 'border-(--sketch-primary) bg-(--sketch-primary)/20 text-(--sketch-primary) hover:bg-(--sketch-primary)/30'
            }`}
          >
            {copied ? <FaCheck size={11} /> : <FaCopy size={11} />}
            <span>{copied ? '¡Copiado!' : 'Copiar fragmento'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
