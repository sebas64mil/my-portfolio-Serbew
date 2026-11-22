import React, { useState } from 'react';
import { getIcon } from '../../../data/registries/iconRegistry';
import SnippetModal from './SnippetModal';
import { formatItemSnippet, copyToClipboard } from '../utils/storage';
import { FaPlus, FaTrash, FaCheck, FaTimes, FaCopy, FaCode } from 'react-icons/fa';

export default function SkillsEditor({ data = {}, technologies = [], onChange }) {
  const categoryKeys = Object.keys(data);
  const [activeCategory, setActiveCategory] = useState(categoryKeys[0] || '');
  const [copiedId, setCopiedId] = useState(null);

  // Modal de snippet
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSnippet, setModalSnippet] = useState('');
  const [modalTitle, setModalTitle] = useState('');

  const [newCatId, setNewCatId] = useState('');
  const [newCatLabel, setNewCatLabel] = useState('');
  const [newCatCore, setNewCatCore] = useState('');

  const currentCategory = data[activeCategory] || {
    id: activeCategory,
    label: '',
    core: '',
    technologies: [],
  };

  const handleUpdateCurrent = (field, value) => {
    onChange({
      ...data,
      [activeCategory]: {
        ...currentCategory,
        [field]: value,
      },
    });
  };

  const handleToggleTech = (techId) => {
    const list = currentCategory.technologies || [];
    const exists = list.includes(techId);
    const updated = exists ? list.filter((id) => id !== techId) : [...list, techId];
    handleUpdateCurrent('technologies', updated);
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCatId.trim() || !newCatLabel.trim()) return;
    const catIdClean = newCatId.trim().toLowerCase().replace(/\s+/g, '-');
    if (data[catIdClean]) {
      alert(`La categoría "${catIdClean}" ya existe.`);
      return;
    }

    const updated = {
      ...data,
      [catIdClean]: {
        id: catIdClean,
        label: newCatLabel.trim(),
        core: newCatCore.trim() || newCatLabel.trim(),
        technologies: [],
      },
    };
    onChange(updated);
    setActiveCategory(catIdClean);
    setNewCatId('');
    setNewCatLabel('');
    setNewCatCore('');
  };

  const handleDeleteCategory = (catKey) => {
    if (categoryKeys.length <= 1) {
      alert('Debe haber al menos una categoría en el árbol de habilidades.');
      return;
    }
    const updated = { ...data };
    delete updated[catKey];
    onChange(updated);
    const remaining = Object.keys(updated);
    setActiveCategory(remaining[0] || '');
  };

  const handleOpenSnippetModal = (item) => {
    const code = formatItemSnippet(item, 'skillTreeBranch');
    setModalTitle(`Fragmento de Rama: ${item.label}`);
    setModalSnippet(code);
    setModalOpen(true);
  };

  const handleQuickCopy = async (item) => {
    const code = formatItemSnippet(item, 'skillTreeBranch');
    await copyToClipboard(code);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl font-mono text-xs">
      <div>
        <h3 className="text-sm font-bold text-zinc-200">
          Configuración del Skill Tree (Árbol de Habilidades)
        </h3>
        <p className="text-xs text-zinc-400">
          Cada pestaña del árbol agrupa herramientas alrededor de un núcleo central. Selecciona las herramientas asociadas desde el catálogo.
        </p>
      </div>

      {/* Tabs de selección de categoría */}
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800 pb-3">
        {categoryKeys.map((catKey) => {
          const cat = data[catKey];
          return (
            <div key={catKey} className="flex items-center">
              <button
                type="button"
                onClick={() => setActiveCategory(catKey)}
                className={`px-3 py-1.5 rounded-l text-xs font-mono transition-colors ${
                  activeCategory === catKey
                    ? 'bg-(--sketch-primary)/20 text-(--sketch-primary) border border-(--sketch-primary)/60'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {cat.label || catKey} ({cat.technologies?.length || 0})
              </button>
              <button
                type="button"
                onClick={() => handleDeleteCategory(catKey)}
                className="px-2 py-1.5 rounded-r bg-zinc-900 border border-l-0 border-zinc-800 text-zinc-500 hover:text-red-400 text-xs"
                title="Eliminar categoría"
              >
                <FaTimes size={10} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Formulario de la categoría activa */}
      {currentCategory && (
        <div className="flex flex-col gap-5 p-4 bg-zinc-950/80 border border-zinc-800 rounded font-mono text-xs">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="text-xs font-bold text-(--sketch-primary)">
              Rama activa: {currentCategory.label}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleQuickCopy(currentCategory)}
                className="px-2.5 py-1 rounded border border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-cyan-300 text-[11px] flex items-center gap-1.5"
                title="Copiar fragmento individual"
              >
                {copiedId === currentCategory.id ? (
                  <FaCheck size={10} className="text-emerald-400" />
                ) : (
                  <FaCopy size={10} />
                )}
                <span>Copiar Rama</span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenSnippetModal(currentCategory)}
                className="sketch-btn py-1 px-3 text-[11px] flex items-center gap-1.5"
              >
                <FaCode size={10} /> Ver fragmento para skills.js
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-zinc-500">Etiqueta de la Pestaña (Tab)</label>
              <input
                type="text"
                value={currentCategory.label || ''}
                onChange={(e) => handleUpdateCurrent('label', e.target.value)}
                className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-zinc-500">Elemento Central (Core)</label>
              <input
                type="text"
                value={currentCategory.core || ''}
                onChange={(e) => handleUpdateCurrent('core', e.target.value)}
                className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-cyan-400 focus:outline-none focus:border-(--sketch-primary)"
              />
            </div>
          </div>

          {/* Selector de Tecnologías Asociadas */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs text-zinc-300 font-bold">
                Tecnologías asociadas a esta rama: ({currentCategory.technologies?.length || 0})
              </label>
              <span className="text-[11px] text-zinc-500">
                Haz clic en una tecnología para activarla o desactivarla
              </span>
            </div>

            <div className="flex flex-wrap gap-2 p-3 bg-black/60 border border-zinc-800 rounded max-h-56 overflow-y-auto">
              {technologies.map((tech) => {
                const isSelected = (currentCategory.technologies || []).includes(tech.id);
                const IconComp = getIcon(tech.icon);

                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => handleToggleTech(tech.id)}
                    className={`px-2.5 py-1.5 rounded border text-xs flex items-center gap-1.5 transition-all ${
                      isSelected
                        ? 'border-(--sketch-primary) bg-(--sketch-primary)/20 text-white font-bold shadow-[0_0_8px_rgba(0,240,255,0.2)]'
                        : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300'
                    }`}
                  >
                    {IconComp && <IconComp className={isSelected ? 'text-cyan-400' : 'text-zinc-500'} />}
                    <span>{tech.name}</span>
                    {isSelected ? <FaCheck size={9} className="text-cyan-400 ml-1" /> : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Previsualización rápida del nodo central y sus herramientas */}
          <div className="mt-3 p-4 rounded border border-dashed border-zinc-700 bg-black/40 text-center">
            <span className="text-[10px] uppercase text-zinc-500 block mb-2">
              Vista previa conceptual del Skill Tree:
            </span>
            <div className="inline-block px-4 py-2 border border-(--sketch-primary) bg-cyan-950/20 text-(--sketch-primary) font-sketch text-base mb-4 rounded shadow-[0_0_12px_rgba(0,240,255,0.2)]">
              {currentCategory.core}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {(currentCategory.technologies || []).map((tId) => {
                const tObj = technologies.find((t) => t.id === tId);
                if (!tObj) return null;
                const IconComp = getIcon(tObj.icon);
                return (
                  <div
                    key={tId}
                    className="px-3 py-1 bg-zinc-900 border border-zinc-700 rounded text-xs flex items-center gap-1.5 text-zinc-200"
                  >
                    {IconComp && <IconComp className="text-cyan-400" />}
                    <span>{tObj.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Formulario para añadir nueva categoría */}
      <form
        onSubmit={handleAddCategory}
        className="p-3 bg-zinc-950/40 border border-zinc-800/80 rounded flex flex-wrap items-end gap-3 font-mono text-xs"
      >
        <span className="font-bold text-zinc-400 w-full mb-1 flex items-center gap-1.5">
          <FaPlus size={10} className="text-(--sketch-secondary)" /> Añadir nueva categoría al árbol:
        </span>
        <div className="flex flex-col gap-1 w-32">
          <label className="text-[10px] text-zinc-500">ID (slug)</label>
          <input
            type="text"
            value={newCatId}
            onChange={(e) => setNewCatId(e.target.value)}
            placeholder="ej: ai"
            className="bg-black/70 border border-zinc-700 rounded px-2 py-1 text-zinc-200 focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1 w-36">
          <label className="text-[10px] text-zinc-500">Etiqueta Tab</label>
          <input
            type="text"
            value={newCatLabel}
            onChange={(e) => setNewCatLabel(e.target.value)}
            placeholder="ej: AI & ML"
            className="bg-black/70 border border-zinc-700 rounded px-2 py-1 text-zinc-200 focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1 flex-1 min-w-[150px]">
          <label className="text-[10px] text-zinc-500">Core (Centro)</label>
          <input
            type="text"
            value={newCatCore}
            onChange={(e) => setNewCatCore(e.target.value)}
            placeholder="ej: Inteligencia Artificial"
            className="bg-black/70 border border-zinc-700 rounded px-2 py-1 text-zinc-200 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="sketch-btn py-1 px-3 text-xs bg-(--sketch-secondary)/20 text-(--sketch-secondary) border-(--sketch-secondary)"
        >
          Crear Categoría
        </button>
      </form>

      {/* Modal para copiar fragmento */}
      <SnippetModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        fileName="src/data/content/skills.js"
        snippetCode={modalSnippet}
      />
    </div>
  );
}
