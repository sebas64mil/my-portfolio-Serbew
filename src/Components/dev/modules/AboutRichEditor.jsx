import React, { useState } from 'react';
import RichText from '../../content/RichText';
import { FaTrash, FaArrowUp, FaArrowDown, FaPlus, FaBold, FaPalette } from 'react-icons/fa';

export default function AboutRichEditor({ segments = [], onChange }) {
  const [newText, setNewText] = useState('');
  const [newBold, setNewBold] = useState(false);
  const [newColor, setNewColor] = useState('text');

  const handleTextChange = (index, text) => {
    const updated = [...segments];
    updated[index] = { ...updated[index], text };
    onChange(updated);
  };

  const handleBoldToggle = (index) => {
    const updated = [...segments];
    updated[index] = { ...updated[index], bold: !updated[index].bold };
    onChange(updated);
  };

  const handleColorChange = (index, color) => {
    const updated = [...segments];
    updated[index] = { ...updated[index], color };
    onChange(updated);
  };

  const handleMove = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= segments.length) return;
    const updated = [...segments];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    onChange(updated);
  };

  const handleDelete = (index) => {
    const updated = segments.filter((_, i) => i !== index);
    onChange(updated);
  };

  const handleAddSegment = (e) => {
    e.preventDefault();
    if (!newText.trim()) return;
    const newSeg = {
      text: newText,
      ...(newBold ? { bold: true } : {}),
      color: newColor,
    };
    onChange([...segments, newSeg]);
    setNewText('');
    setNewBold(false);
    setNewColor('text');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Live Preview */}
      <div className="p-4 rounded border border-dashed border-(--sketch-primary)/40 bg-black/60">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-xs uppercase tracking-wider text-(--sketch-primary)">
            Previsualización en tiempo real (About):
          </span>
          <span className="text-[11px] font-mono text-zinc-400">
            {segments.length} segmentos
          </span>
        </div>
        <p className="font-mono text-sm leading-relaxed p-3 bg-black/80 rounded border border-zinc-800 text-zinc-200">
          <RichText segments={segments} />
        </p>
      </div>

      {/* Lista de segmentos editables */}
      <div className="flex flex-col gap-2 max-h-[460px] overflow-y-auto pr-1">
        {segments.map((seg, i) => (
          <div
            key={i}
            className="flex items-center gap-2 p-2 bg-zinc-900/90 border border-zinc-800 rounded text-xs font-mono hover:border-zinc-700 transition-colors"
          >
            {/* Índice */}
            <span className="text-zinc-500 w-5 text-center select-none">{i + 1}</span>

            {/* Texto editable */}
            <input
              type="text"
              value={seg.text}
              onChange={(e) => handleTextChange(i, e.target.value)}
              className="flex-1 bg-black/60 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
              placeholder="Texto del segmento..."
            />

            {/* Negrita toggle */}
            <button
              type="button"
              onClick={() => handleBoldToggle(i)}
              className={`p-1.5 rounded border transition-colors flex items-center justify-center ${
                seg.bold
                  ? 'border-(--sketch-primary) bg-(--sketch-primary)/20 text-(--sketch-primary)'
                  : 'border-zinc-700 bg-black/40 text-zinc-400 hover:text-white'
              }`}
              title="Negrita"
            >
              <FaBold size={11} />
            </button>

            {/* Color selector */}
            <div className="flex items-center gap-1 bg-black/50 border border-zinc-700 rounded px-1.5 py-1">
              <FaPalette size={10} className="text-zinc-500" />
              <select
                value={seg.color || 'text'}
                onChange={(e) => handleColorChange(i, e.target.value)}
                className="bg-transparent text-[11px] text-zinc-300 focus:outline-none cursor-pointer"
              >
                <option value="text" className="bg-zinc-900 text-white">Blanco (text)</option>
                <option value="primary" className="bg-zinc-900 text-cyan-400">Cian (primary)</option>
                <option value="secondary" className="bg-zinc-900 text-fuchsia-400">Magenta (secondary)</option>
              </select>
            </div>

            {/* Reordenar */}
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => handleMove(i, -1)}
                disabled={i === 0}
                className="p-1 text-zinc-400 hover:text-white disabled:opacity-30 disabled:hover:text-zinc-400"
                title="Mover arriba"
              >
                <FaArrowUp size={10} />
              </button>
              <button
                type="button"
                onClick={() => handleMove(i, 1)}
                disabled={i === segments.length - 1}
                className="p-1 text-zinc-400 hover:text-white disabled:opacity-30 disabled:hover:text-zinc-400"
                title="Mover abajo"
              >
                <FaArrowDown size={10} />
              </button>
            </div>

            {/* Eliminar */}
            <button
              type="button"
              onClick={() => handleDelete(i)}
              className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-950/40 rounded transition-colors"
              title="Eliminar segmento"
            >
              <FaTrash size={11} />
            </button>
          </div>
        ))}
      </div>

      {/* Formulario para añadir nuevo segmento */}
      <form
        onSubmit={handleAddSegment}
        className="flex flex-wrap items-center gap-3 p-3 bg-zinc-950/80 rounded border border-zinc-800"
      >
        <span className="font-mono text-xs text-zinc-400 font-bold flex items-center gap-1.5">
          <FaPlus size={10} className="text-(--sketch-primary)" />
          Añadir segmento:
        </span>

        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="Escribe el texto a insertar..."
          className="flex-1 min-w-[200px] bg-black/80 border border-zinc-700 rounded px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
        />

        <button
          type="button"
          onClick={() => setNewBold(!newBold)}
          className={`px-2.5 py-1.5 rounded border text-xs font-mono flex items-center gap-1.5 transition-colors ${
            newBold
              ? 'border-(--sketch-primary) bg-(--sketch-primary)/20 text-(--sketch-primary)'
              : 'border-zinc-700 bg-black/40 text-zinc-400'
          }`}
        >
          <FaBold size={10} />
          {newBold ? 'Negrita' : 'Normal'}
        </button>

        <select
          value={newColor}
          onChange={(e) => setNewColor(e.target.value)}
          className="bg-black border border-zinc-700 rounded px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none cursor-pointer"
        >
          <option value="text">Blanco (text)</option>
          <option value="primary">Cian (primary)</option>
          <option value="secondary">Magenta (secondary)</option>
        </select>

        <button
          type="submit"
          className="sketch-btn text-xs py-1.5 px-3 bg-(--sketch-primary)/20 text-(--sketch-primary) border-(--sketch-primary)"
        >
          Insertar
        </button>
      </form>
    </div>
  );
}
