import React, { useState } from 'react';
import { getIcon, iconRegistry } from '../../../data/registries/iconRegistry';
import SnippetModal from './SnippetModal';
import { formatItemSnippet, copyToClipboard } from '../utils/storage';
import { FaTrash, FaPlus, FaSearch, FaCopy, FaCode, FaCheck } from 'react-icons/fa';

export default function TechnologiesEditor({ data = [], onChange }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  // Snippet Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSnippet, setModalSnippet] = useState('');
  const [modalTitle, setModalTitle] = useState('');

  const [newId, setNewId] = useState('');
  const [newName, setNewName] = useState('');
  const [newIcon, setNewIcon] = useState('react');
  const [newCategory, setNewCategory] = useState('game-development');

  const iconKeys = Object.keys(iconRegistry);

  const categories = [
    { id: 'all', label: 'Todas' },
    { id: 'game-development', label: 'Game Dev' },
    { id: 'web-development', label: 'Web Dev' },
    { id: 'design', label: 'Diseño' },
    { id: 'tools', label: 'Herramientas' },
    { id: '3d', label: '3D' },
    { id: 'art', label: 'Arte' },
    { id: 'video', label: 'Video' },
  ];

  const handleUpdate = (index, field, value) => {
    const list = [...data];
    list[index] = { ...list[index], [field]: value };
    onChange(list);
  };

  const handleDelete = (index) => {
    const list = data.filter((_, i) => i !== index);
    onChange(list);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newId.trim() || !newName.trim()) return;

    // Verificar id único
    const idClean = newId.trim().toLowerCase().replace(/\s+/g, '-');
    if (data.some((t) => t.id === idClean)) {
      alert(`El ID "${idClean}" ya existe. Debe ser único.`);
      return;
    }

    const newTech = {
      id: idClean,
      name: newName.trim(),
      icon: newIcon,
      category: newCategory,
    };

    onChange([...data, newTech]);
    setNewId('');
    setNewName('');
    setNewIcon('react');
  };

  const handleOpenSnippetModal = (item) => {
    const code = formatItemSnippet(item, 'technology');
    setModalTitle(`Fragmento de Tecnología: ${item.name}`);
    setModalSnippet(code);
    setModalOpen(true);
  };

  const handleQuickCopy = async (item) => {
    const code = formatItemSnippet(item, 'technology');
    await copyToClipboard(code);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const filtered = data.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col gap-6 max-w-5xl font-mono text-xs">
      <div>
        <h3 className="text-sm font-bold text-zinc-200">
          Catálogo Central de Tecnologías y Herramientas
        </h3>
        <p className="text-xs text-zinc-400">
          Cada tecnología se define aquí una sola vez y luego se puede vincular a las ramas del Skill Tree o a proyectos.
        </p>
      </div>

      {/* Formulario para agregar nueva tecnología */}
      <form
        onSubmit={handleAdd}
        className="p-4 bg-zinc-950/80 border border-zinc-800 rounded flex flex-col md:flex-row items-end gap-3"
      >
        <div className="flex flex-col gap-1 w-full md:w-36">
          <label className="text-[10px] text-zinc-500">ID Único (slug)</label>
          <input
            type="text"
            value={newId}
            onChange={(e) => setNewId(e.target.value)}
            placeholder="ej: godot"
            className="bg-black/80 border border-zinc-700 rounded px-2.5 py-1.5 text-cyan-400 focus:outline-none focus:border-(--sketch-primary)"
          />
        </div>

        <div className="flex flex-col gap-1 w-full md:w-44">
          <label className="text-[10px] text-zinc-500">Nombre Visible</label>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="ej: Godot Engine"
            className="bg-black/80 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
          />
        </div>

        <div className="flex flex-col gap-1 w-full md:w-36">
          <label className="text-[10px] text-zinc-500">Icono</label>
          <select
            value={newIcon}
            onChange={(e) => setNewIcon(e.target.value)}
            className="bg-black border border-zinc-700 rounded px-2 py-1.5 text-zinc-200 focus:outline-none cursor-pointer"
          >
            {iconKeys.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1 w-full md:w-36">
          <label className="text-[10px] text-zinc-500">Categoría</label>
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="bg-black border border-zinc-700 rounded px-2 py-1.5 text-zinc-200 focus:outline-none cursor-pointer"
          >
            <option value="game-development">Game Dev</option>
            <option value="web-development">Web Dev</option>
            <option value="design">Diseño</option>
            <option value="tools">Herramientas</option>
            <option value="3d">3D</option>
            <option value="art">Arte</option>
            <option value="video">Video</option>
          </select>
        </div>

        <button
          type="submit"
          className="sketch-btn py-1.5 px-4 text-xs flex items-center justify-center gap-1.5 h-8 shrink-0 bg-(--sketch-primary)/20 text-(--sketch-primary) border-(--sketch-primary)"
        >
          <FaPlus size={10} /> Añadir
        </button>
      </form>

      {/* Barra de búsqueda y filtros */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 bg-black/60 border border-zinc-700 rounded px-3 py-1.5 w-full md:w-72">
          <FaSearch size={11} className="text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nombre o ID..."
            className="bg-transparent text-zinc-200 focus:outline-none w-full"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 text-[11px]">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCategory(c.id)}
              className={`px-2.5 py-1 rounded transition-colors ${
                selectedCategory === c.id
                  ? 'bg-(--sketch-primary)/20 text-(--sketch-primary) border border-(--sketch-primary)/60'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de tecnologías */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {filtered.map((item) => {
          const originalIndex = data.findIndex((t) => t.id === item.id);
          const IconComp = getIcon(item.icon);
          const isCopied = copiedId === item.id;

          return (
            <div
              key={item.id}
              className="p-3 bg-zinc-900/90 border border-zinc-800 rounded flex flex-col gap-2 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded border border-zinc-700 bg-black/50 flex items-center justify-center text-base"
                    style={{ color: 'var(--sketch-primary)' }}
                  >
                    {IconComp ? <IconComp /> : <span className="text-[10px]">?</span>}
                  </div>
                  <div>
                    <span className="font-bold text-zinc-200 block">{item.name}</span>
                    <span className="text-[10px] text-zinc-500 block">id: {item.id}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleQuickCopy(item)}
                    className={`p-1.5 rounded border transition-colors ${
                      isCopied
                        ? 'border-emerald-500 text-emerald-400 bg-emerald-950/40'
                        : 'border-zinc-700 text-zinc-400 hover:text-cyan-300'
                    }`}
                    title="Copiar fragmento individual"
                  >
                    {isCopied ? <FaCheck size={10} /> : <FaCopy size={10} />}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenSnippetModal(item)}
                    className="p-1.5 rounded border border-zinc-700 text-zinc-400 hover:text-white"
                    title="Ver fragmento de código"
                  >
                    <FaCode size={10} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(originalIndex)}
                    className="p-1.5 text-red-400 hover:text-red-300 rounded"
                    title="Eliminar tecnología"
                  >
                    <FaTrash size={10} />
                  </button>
                </div>
              </div>

              {/* Editores rápidos inline */}
              <div className="grid grid-cols-2 gap-2 mt-1">
                <div>
                  <label className="text-[9px] text-zinc-500 block">Nombre</label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => handleUpdate(originalIndex, 'name', e.target.value)}
                    className="w-full bg-black/70 border border-zinc-700 rounded px-1.5 py-0.5 text-zinc-200 text-[11px]"
                  />
                </div>
                <div>
                  <label className="text-[9px] text-zinc-500 block">Icono</label>
                  <select
                    value={item.icon}
                    onChange={(e) => handleUpdate(originalIndex, 'icon', e.target.value)}
                    className="w-full bg-black border border-zinc-700 rounded px-1.5 py-0.5 text-zinc-200 text-[11px]"
                  >
                    {iconKeys.map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal para copiar fragmento */}
      <SnippetModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        fileName="src/data/content/technologies.js"
        snippetCode={modalSnippet}
      />
    </div>
  );
}
