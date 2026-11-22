import React, { useState } from 'react';
import SnippetModal from './SnippetModal';
import { formatItemSnippet, copyToClipboard } from '../utils/storage';
import { FaTrash, FaPlus, FaArrowUp, FaArrowDown, FaCopy, FaCode, FaCheck } from 'react-icons/fa';

export default function NavigationEditor({ data, onChange }) {
  const [copiedId, setCopiedId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSnippet, setModalSnippet] = useState('');
  const [modalTitle, setModalTitle] = useState('');

  const localLinks = data.localLinks || [];
  const pageLinks = data.pageLinks || [];

  // Local links handlers
  const handleLocalChange = (index, field, value) => {
    const list = [...localLinks];
    list[index] = { ...list[index], [field]: value };
    onChange({ ...data, localLinks: list });
  };

  const handleAddLocal = () => {
    const id = `nav-local-${Date.now()}`;
    const list = [...localLinks, { id, label: 'Nuevo Enlace', href: '#seccion' }];
    onChange({ ...data, localLinks: list });
  };

  const handleMoveLocal = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= localLinks.length) return;
    const list = [...localLinks];
    const [moved] = list.splice(index, 1);
    list.splice(target, 0, moved);
    onChange({ ...data, localLinks: list });
  };

  const handleDeleteLocal = (index) => {
    const list = localLinks.filter((_, i) => i !== index);
    onChange({ ...data, localLinks: list });
  };

  // Page links handlers
  const handlePageChange = (index, field, value) => {
    const list = [...pageLinks];
    list[index] = { ...list[index], [field]: value, href: value, path: value };
    onChange({ ...data, pageLinks: list });
  };

  const handleAddPage = () => {
    const id = `nav-page-${Date.now()}`;
    const list = [...pageLinks, { id, label: 'Nueva Página', path: '/nueva', href: '/nueva' }];
    onChange({ ...data, pageLinks: list });
  };

  const handleDeletePage = (index) => {
    const list = pageLinks.filter((_, i) => i !== index);
    onChange({ ...data, pageLinks: list });
  };

  const handleOpenSnippetModal = (item, type, title) => {
    const code = formatItemSnippet(item, type);
    setModalTitle(title);
    setModalSnippet(code);
    setModalOpen(true);
  };

  const handleQuickCopy = async (item, type, id) => {
    const code = formatItemSnippet(item, type);
    await copyToClipboard(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="flex flex-col gap-8 max-w-4xl font-mono text-xs">
      {/* 1. Local Links */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
          <div>
            <h3 className="text-sm font-bold text-zinc-200">
              Enlaces Locales (Secciones de la Landing)
            </h3>
            <p className="text-xs text-zinc-400">
              Navegan a los elementos con anclas (#hero, #about, #skills, etc.).
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddLocal}
            className="sketch-btn text-xs py-1.5 px-3 flex items-center gap-1.5 bg-(--sketch-primary)/20 text-(--sketch-primary) border-(--sketch-primary)"
          >
            <FaPlus size={10} /> Añadir Local
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {localLinks.map((link, i) => {
            const isCopied = copiedId === `local-${link.id || i}`;
            return (
              <div
                key={link.id || i}
                className="flex items-center gap-2 p-2.5 bg-zinc-900/90 border border-zinc-800 rounded hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => handleMoveLocal(i, -1)}
                    disabled={i === 0}
                    className="p-1 text-zinc-400 hover:text-white disabled:opacity-30"
                    title="Subir"
                  >
                    <FaArrowUp size={10} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveLocal(i, 1)}
                    disabled={i === localLinks.length - 1}
                    className="p-1 text-zinc-400 hover:text-white disabled:opacity-30"
                    title="Bajar"
                  >
                    <FaArrowDown size={10} />
                  </button>
                </div>

                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => handleLocalChange(i, 'label', e.target.value)}
                  placeholder="Etiqueta visible..."
                  className="w-40 bg-black/70 border border-zinc-700 rounded px-2.5 py-1 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
                />

                <input
                  type="text"
                  value={link.href}
                  onChange={(e) => handleLocalChange(i, 'href', e.target.value)}
                  placeholder="#seccion"
                  className="flex-1 bg-black/70 border border-zinc-700 rounded px-2.5 py-1 text-cyan-400 focus:outline-none focus:border-(--sketch-primary)"
                />

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleQuickCopy(link, 'navLocal', `local-${link.id || i}`)}
                    className={`p-1.5 rounded border transition-colors ${
                      isCopied
                        ? 'border-emerald-500 text-emerald-400 bg-emerald-950/40'
                        : 'border-zinc-700 text-zinc-400 hover:text-cyan-300'
                    }`}
                    title="Copiar fragmento"
                  >
                    {isCopied ? <FaCheck size={11} /> : <FaCopy size={11} />}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleOpenSnippetModal(link, 'navLocal', `Fragmento de Enlace: ${link.label}`)
                    }
                    className="p-1.5 rounded border border-zinc-700 text-zinc-400 hover:text-white"
                    title="Ver fragmento de código"
                  >
                    <FaCode size={11} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteLocal(i)}
                    className="p-1.5 text-red-400 hover:text-red-300 rounded"
                    title="Eliminar"
                  >
                    <FaTrash size={11} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Page Links */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
          <div>
            <h3 className="text-sm font-bold text-zinc-200">
              Enlaces a Otras Páginas (Rutas de la aplicación)
            </h3>
            <p className="text-xs text-zinc-400">
              Enlaces que llevan a rutas como /projects, /contact, etc.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddPage}
            className="sketch-btn text-xs py-1.5 px-3 flex items-center gap-1.5 bg-(--sketch-secondary)/20 text-(--sketch-secondary) border-(--sketch-secondary)"
          >
            <FaPlus size={10} /> Añadir Página
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {pageLinks.map((link, i) => {
            const isCopied = copiedId === `page-${link.id || i}`;
            return (
              <div
                key={link.id || i}
                className="flex items-center gap-2 p-2.5 bg-zinc-900/90 border border-zinc-800 rounded hover:border-zinc-700 transition-colors"
              >
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => handlePageChange(i, 'label', e.target.value)}
                  placeholder="Etiqueta..."
                  className="w-40 bg-black/70 border border-zinc-700 rounded px-2.5 py-1 text-zinc-200 focus:outline-none focus:border-(--sketch-secondary)"
                />

                <input
                  type="text"
                  value={link.path || link.href}
                  onChange={(e) => handlePageChange(i, 'path', e.target.value)}
                  placeholder="/ruta"
                  className="flex-1 bg-black/70 border border-zinc-700 rounded px-2.5 py-1 text-fuchsia-400 focus:outline-none focus:border-(--sketch-secondary)"
                />

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleQuickCopy(link, 'navPage', `page-${link.id || i}`)}
                    className={`p-1.5 rounded border transition-colors ${
                      isCopied
                        ? 'border-emerald-500 text-emerald-400 bg-emerald-950/40'
                        : 'border-zinc-700 text-zinc-400 hover:text-cyan-300'
                    }`}
                    title="Copiar fragmento"
                  >
                    {isCopied ? <FaCheck size={11} /> : <FaCopy size={11} />}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleOpenSnippetModal(link, 'navPage', `Fragmento de Página: ${link.label}`)
                    }
                    className="p-1.5 rounded border border-zinc-700 text-zinc-400 hover:text-white"
                    title="Ver fragmento de código"
                  >
                    <FaCode size={11} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeletePage(i)}
                    className="p-1.5 text-red-400 hover:text-red-300 rounded"
                    title="Eliminar"
                  >
                    <FaTrash size={11} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal para copiar fragmento */}
      <SnippetModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        fileName="src/data/content/navigation.js"
        snippetCode={modalSnippet}
      />
    </div>
  );
}
