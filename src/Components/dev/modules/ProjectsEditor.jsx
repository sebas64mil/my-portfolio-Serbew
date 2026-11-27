import React, { useState, useMemo } from 'react';
import SnippetModal from './SnippetModal';
import ProjectRichEditor from './ProjectRichEditor';
import { formatItemSnippet, copyToClipboard } from '../utils/storage';
import { defaultTechnologies } from '../../../data/content/technologies';
import { allImages, getFolders, getImagesByFolder } from '../../../utils/imageRegistry';
import {
  FaPlus,
  FaTrash,
  FaCopy,
  FaCode,
  FaExternalLinkAlt,
  FaGamepad,
  FaGlobe,
  FaCogs,
  FaCheck,
  FaTimes,
  FaTag,
  FaTools,
  FaImage,
  FaImages,
  FaFolderOpen,
} from 'react-icons/fa';

const PLATFORM_OPTIONS = [
  { value: 'itchio', label: 'itchio — Itch.io' },
  { value: 'WordPress', label: 'WordPress' },
  { value: 'github', label: 'github — GitHub' },
  { value: 'Steam', label: 'Steam' },
  { value: 'Vercel', label: 'Vercel' },
  { value: 'Web', label: 'Web / Demo en línea' },
  { value: 'custom', label: 'Otra (personalizada)...' },
];

export default function ProjectsEditor({ data = { webProjects: [], gameProjects: [], systemsProjects: [] }, onChange }) {
  const [activeCategory, setActiveCategory] = useState('gameProjects'); // 'gameProjects' | 'webProjects' | 'systemsProjects'
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // Modal de snippet
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSnippet, setModalSnippet] = useState('');
  const [modalTitle, setModalTitle] = useState('');

  // Input states para Tags y Tools
  const [tagInput, setTagInput] = useState('');
  const [customToolInput, setCustomToolInput] = useState('');

  // Estado para el selector de imágenes
  const [selectedFolder, setSelectedFolder] = useState('');
  const imageFolders = useMemo(() => getFolders().filter(f => f !== '__root__'), []);

  // Lista combinada de herramientas disponibles (catálogo predeterminado + proyectos)
  const availableTools = useMemo(() => {
    const fromDefault = (defaultTechnologies || []).map((t) => t.name);
    const fromData = Object.values(data).flatMap((list) =>
      Array.isArray(list) ? list.flatMap((p) => p.tools || []) : []
    );
    const extras = ['Unreal Engine', 'Godot', 'Python', 'C++', 'Docker', 'HLSL / Shaders'];
    return Array.from(new Set([...fromDefault, ...extras, ...fromData]))
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));
  }, [data]);

  // Lista combinada de tags / gameTypes disponibles
  const availableTags = useMemo(() => {
    const baseTags = [
      '2D',
      '3D',
      'Prototipo',
      'Puzzles',
      'Multijugador',
      'Jam',
      'Minijuegos',
      'AR',
      'VR',
      'Diseño Web',
      'Landing Page',
      'WordPress',
      'Aprendizaje',
      'TCP',
      'Sanda',
      'Plataformas',
      'Pixel Art',
      'Shader',
      'Mecánicas',
    ];
    const fromData = Object.values(data).flatMap((list) =>
      Array.isArray(list) ? list.flatMap((p) => p.gameTypes || []) : []
    );
    return Array.from(new Set([...baseTags, ...fromData]))
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));
  }, [data]);

  const handleAddTool = (tool) => {
    if (!tool || !activeProject) return;
    const cleanTool = tool.trim();
    if (!cleanTool) return;
    const currentTools = activeProject.tools || [];
    if (!currentTools.includes(cleanTool)) {
      updateCurrentProject('tools', [...currentTools, cleanTool]);
    }
  };

  const handleRemoveTool = (toolToRemove) => {
    if (!activeProject) return;
    const currentTools = activeProject.tools || [];
    updateCurrentProject(
      'tools',
      currentTools.filter((t) => t !== toolToRemove)
    );
  };

  const handleAddTag = (tag) => {
    if (!tag || !activeProject) return;
    const cleanTag = tag.trim();
    if (!cleanTag) return;
    const currentTags = activeProject.gameTypes || [];
    if (!currentTags.includes(cleanTag)) {
      updateCurrentProject('gameTypes', [...currentTags, cleanTag]);
    }
    setTagInput('');
  };

  const handleRemoveTag = (tagToRemove) => {
    if (!activeProject) return;
    const currentTags = activeProject.gameTypes || [];
    updateCurrentProject(
      'gameTypes',
      currentTags.filter((t) => t !== tagToRemove)
    );
  };

  // ── Handlers de imágenes ───────────────────────────────
  const handleSetCoverImage = (imageUrl) => {
    if (!activeProject) return;
    updateCurrentProject('coverImage', imageUrl || null);
  };

  const handleAddGalleryImage = (imageUrl) => {
    if (!activeProject || !imageUrl) return;
    const currentImages = activeProject.images || [];
    // Evitar duplicados (comparando URL)
    if (!currentImages.includes(imageUrl)) {
      updateCurrentProject('images', [...currentImages, imageUrl]);
    }
  };

  const handleRemoveGalleryImage = (imageUrl) => {
    if (!activeProject) return;
    const currentImages = activeProject.images || [];
    updateCurrentProject(
      'images',
      currentImages.filter((img) => img !== imageUrl)
    );
  };

  const handleReorderGalleryImage = (fromIndex, toIndex) => {
    if (!activeProject) return;
    const currentImages = [...(activeProject.images || [])];
    const [moved] = currentImages.splice(fromIndex, 1);
    currentImages.splice(toIndex, 0, moved);
    updateCurrentProject('images', currentImages);
  };

  // Imágenes filtradas por la carpeta seleccionada
  const folderImages = useMemo(() => {
    if (!selectedFolder) return allImages.filter((img) => img.folder !== '__root__');
    return getImagesByFolder(selectedFolder);
  }, [selectedFolder]);

  const currentList = data[activeCategory] || [];
  const activeProject = currentList.find((p) => p.id === selectedProjectId) || currentList[0];

  const updateCurrentProject = (field, value) => {
    if (!activeProject) return;
    const updatedList = currentList.map((p) => {
      if (p.id === activeProject.id) {
        return { ...p, [field]: value };
      }
      return p;
    });
    onChange({ ...data, [activeCategory]: updatedList });
  };

  const handleAddProject = () => {
    const prefix = activeCategory === 'webProjects' ? 'web' : activeCategory === 'gameProjects' ? 'game' : 'sys';
    const id = `${prefix}-${Date.now()}`;
    const newProject = {
      id,
      category: activeCategory === 'webProjects' ? 'Web' : activeCategory === 'gameProjects' ? 'Game' : 'Systems',
      title: 'Nuevo Proyecto',
      summary: 'Breve resumen descriptivo del proyecto...',
      coverImage: null,
      youtubeUrl: null,
      tools: ['Unity', 'C#'],
      extendedDetails: `**${'Nuevo Proyecto'}** es una experiencia interactiva desarrollada con **Unity** y **C#**.\n\n#### Características principales\n\n- 🎮 **Mecánicas interactivas** y fluidas.\n- 🎨 **Estilo visual** personalizado.\n- 🛠️ **Arquitectura de sistemas** modular.\n\n#### Mi participación\n\nParticipé como desarrollador principal implementando las mecánicas centrales y sistemas visuales.`,
      images: [],
      publishPlatform: 'itchio',
      publishUrl: '',
      gameTypes: ['Prototipo', '3D'],
    };

    const updatedList = [...currentList, newProject];
    onChange({ ...data, [activeCategory]: updatedList });
    setSelectedProjectId(id);
  };

  const handleDeleteProject = (id) => {
    if (currentList.length <= 1) {
      alert('Se recomienda mantener al menos un proyecto en la colección.');
    }
    const updatedList = currentList.filter((p) => p.id !== id);
    onChange({ ...data, [activeCategory]: updatedList });
    if (selectedProjectId === id) {
      setSelectedProjectId(updatedList[0]?.id || null);
    }
  };

  const handleOpenSnippetModal = (project) => {
    const code = formatItemSnippet(project, 'project');
    setModalTitle(`Fragmento de Proyecto: ${project.title}`);
    setModalSnippet(code);
    setModalOpen(true);
  };

  const handleQuickCopy = async (project) => {
    const code = formatItemSnippet(project, 'project');
    await copyToClipboard(code);
    setCopiedId(project.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="flex flex-col gap-6 max-w-6xl font-mono text-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
        <div>
          <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
            <span>Editor de Proyectos y Experiencias</span>
            <span className="text-[10px] text-zinc-500 font-normal">
              (Almacenados en <code className="text-cyan-400">src/data/projectsData.js</code>)
            </span>
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Crea, edita y exporta fragmentos para proyectos de Videojuegos, Web y Sistemas técnicos.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddProject}
          className="sketch-btn py-1.5 px-3.5 text-xs flex items-center gap-1.5 bg-(--sketch-primary)/20 text-(--sketch-primary) border-(--sketch-primary)"
        >
          <FaPlus size={10} /> Añadir Proyecto
        </button>
      </div>

      {/* Tabs de categorías: Game / Web / Systems */}
      <div className="flex items-center gap-2">
        {[
          { id: 'gameProjects', label: 'Videojuegos (Game)', icon: FaGamepad, count: data.gameProjects?.length || 0 },
          { id: 'webProjects', label: 'Desarrollo Web', icon: FaGlobe, count: data.webProjects?.length || 0 },
          { id: 'systemsProjects', label: 'Sistemas / Tech Art', icon: FaCogs, count: data.systemsProjects?.length || 0 },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveCategory(tab.id);
                setSelectedProjectId(null);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded transition-colors ${
                isActive
                  ? 'bg-(--sketch-primary)/20 text-(--sketch-primary) border border-(--sketch-primary)/60'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              <Icon size={12} />
              <span>{tab.label}</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-black/40 rounded text-zinc-400">
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Layout de dos columnas: Lista izquierda + Editor derecha */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Columna izquierda: Lista de proyectos */}
        <div className="lg:col-span-4 flex flex-col gap-2 max-h-[660px] overflow-y-auto pr-1">
          {currentList.length === 0 ? (
            <div className="p-6 text-center text-zinc-500 border border-dashed border-zinc-800 rounded">
              No hay proyectos en esta categoría. Haz clic en "Añadir Proyecto".
            </div>
          ) : (
            currentList.map((project) => {
              const isSelected = activeProject?.id === project.id;
              const isCopied = copiedId === project.id;

              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`p-3 rounded border text-left cursor-pointer transition-all flex flex-col gap-2 ${
                    isSelected
                      ? 'border-(--sketch-primary) bg-cyan-950/20 shadow-[0_0_10px_rgba(0,240,255,0.15)]'
                      : 'border-zinc-800 bg-zinc-900/70 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-bold text-zinc-200 line-clamp-1">
                      {project.title || 'Sin título'}
                    </span>
                    <span className="text-[10px] text-zinc-500 shrink-0">{project.id}</span>
                  </div>

                  <p className="text-[11px] text-zinc-400 line-clamp-2">
                    {project.summary || 'Sin resumen'}
                  </p>

                  <div className="flex items-center justify-between pt-1 border-t border-zinc-800/80 mt-1">
                    <span className="text-[10px] text-zinc-500">
                      {project.tools?.join(', ') || 'Sin tools'}
                    </span>

                    {/* Botones de acción rápida en la tarjeta */}
                    <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => handleQuickCopy(project)}
                        className={`p-1.5 rounded border transition-colors ${
                          isCopied
                            ? 'border-emerald-500 text-emerald-400 bg-emerald-950/40'
                            : 'border-zinc-700 text-zinc-400 hover:text-cyan-300'
                        }`}
                        title="Copiar snippet individual (1 clic)"
                      >
                        {isCopied ? <FaCheck size={10} /> : <FaCopy size={10} />}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenSnippetModal(project)}
                        className="p-1.5 rounded border border-zinc-700 text-zinc-400 hover:text-white"
                        title="Ver fragmento de código"
                      >
                        <FaCode size={10} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteProject(project.id)}
                        className="p-1.5 rounded text-red-400 hover:text-red-300 hover:bg-red-950/40"
                        title="Eliminar proyecto"
                      >
                        <FaTrash size={10} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Columna derecha: Formulario detallado del proyecto seleccionado */}
        <div className="lg:col-span-8 p-5 bg-zinc-950/90 border border-zinc-800 rounded flex flex-col gap-4">
          {activeProject ? (
            <>
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-bold text-(--sketch-primary)">
                  Editando: {activeProject.title} (ID: {activeProject.id})
                </span>

                <button
                  type="button"
                  onClick={() => handleOpenSnippetModal(activeProject)}
                  className="sketch-btn py-1 px-3 text-[11px] flex items-center gap-1.5"
                >
                  <FaCode size={10} /> Ver fragmento para pegar en projectsData.js
                </button>
              </div>

              {/* Título y categoría */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 flex flex-col gap-1">
                  <label className="text-[10px] text-zinc-500">Título del Proyecto</label>
                  <input
                    type="text"
                    value={activeProject.title || ''}
                    onChange={(e) => updateCurrentProject('title', e.target.value)}
                    className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-zinc-500">ID / Slug</label>
                  <input
                    type="text"
                    value={activeProject.id || ''}
                    onChange={(e) => updateCurrentProject('id', e.target.value)}
                    className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-cyan-400 focus:outline-none focus:border-(--sketch-primary)"
                  />
                </div>
              </div>

              {/* Resumen */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-zinc-500">Resumen breve (Summary)</label>
                <textarea
                  rows={2}
                  value={activeProject.summary || ''}
                  onChange={(e) => updateCurrentProject('summary', e.target.value)}
                  className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-300 focus:outline-none focus:border-(--sketch-primary)"
                />
              </div>

              {/* Herramientas (Tools) y Etiquetas / Tags - Dispuestas una encima de la otra */}
              <div className="flex flex-col gap-4 w-full">
                {/* Bloque de Herramientas / Tools */}
                <div className="flex flex-col gap-2 p-3.5 rounded bg-zinc-900/40 border border-zinc-800/80 w-full">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] text-zinc-400 font-bold flex items-center gap-1.5">
                      <FaTools className="text-cyan-400" size={11} />
                      <span className="uppercase tracking-wider">Herramientas / Tools</span>
                    </label>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      {activeProject.tools?.length || 0} añadidas
                    </span>
                  </div>

                  {/* Desplegable para seleccionar herramientas */}
                  <div className="w-full">
                    <select
                      value=""
                      onChange={(e) => {
                        if (e.target.value) {
                          handleAddTool(e.target.value);
                        }
                      }}
                      className="w-full bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary) text-xs"
                    >
                      <option value="">-- Seleccionar herramienta del desplegable --</option>
                      {availableTools.map((tool) => {
                        const isAdded = activeProject.tools?.includes(tool);
                        return (
                          <option key={tool} value={tool} disabled={isAdded}>
                            {tool} {isAdded ? '(Añadida)' : ''}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {/* Añadir herramienta personalizada si no está en la lista */}
                  <div className="flex items-center gap-2 w-full">
                    <input
                      type="text"
                      value={customToolInput}
                      onChange={(e) => setCustomToolInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          if (customToolInput.trim()) {
                            handleAddTool(customToolInput);
                            setCustomToolInput('');
                          }
                        }
                      }}
                      placeholder="¿Otra herramienta personalizada? Escríbela..."
                      className="flex-1 min-w-0 bg-black/70 border border-zinc-800 rounded px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-cyan-500 placeholder:text-zinc-600"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (customToolInput.trim()) {
                          handleAddTool(customToolInput);
                          setCustomToolInput('');
                        }
                      }}
                      className="shrink-0 px-3 py-1.5 rounded text-xs font-mono font-medium flex items-center gap-1.5 bg-cyan-950/60 hover:bg-cyan-900/80 text-cyan-300 border border-cyan-700 hover:border-cyan-400 active:scale-95 transition-all shadow-sm"
                    >
                      <FaPlus size={9} />
                      <span>Añadir</span>
                    </button>
                  </div>

                  {/* Chips de herramientas añadidas */}
                  <div className="flex flex-wrap gap-1.5 p-2 bg-black/40 border border-zinc-800/80 rounded min-h-[38px] items-center">
                    {activeProject.tools && activeProject.tools.length > 0 ? (
                      activeProject.tools.map((tool) => (
                        <span
                          key={tool}
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] bg-cyan-950/50 border border-cyan-700/60 text-cyan-300 shadow-sm"
                        >
                          <span>{tool}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveTool(tool)}
                            className="text-cyan-400 hover:text-red-400 transition-colors ml-0.5"
                            title={`Eliminar ${tool}`}
                          >
                            <FaTimes size={9} />
                          </button>
                        </span>
                      ))
                    ) : (
                      <span className="text-[10px] text-zinc-500 italic">
                        Sin herramientas. Selecciona una del desplegable o escribe una nueva.
                      </span>
                    )}
                  </div>
                </div>

                {/* Bloque de Etiquetas / Tags (gameTypes) */}
                <div className="flex flex-col gap-2 p-3.5 rounded bg-zinc-900/40 border border-zinc-800/80 w-full">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] text-zinc-400 font-bold flex items-center gap-1.5">
                      <FaTag className="text-fuchsia-400" size={11} />
                      <span className="uppercase tracking-wider">Etiquetas / Tags</span>
                    </label>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      {activeProject.gameTypes?.length || 0} añadidas
                    </span>
                  </div>

                  {/* Escribir la tag y botón para añadirla sin desbordamiento */}
                  <div className="flex items-center gap-2 w-full">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddTag(tagInput);
                        }
                      }}
                      placeholder="Escribe una tag (ej: 3D, Jam, Prototipo...)"
                      className="flex-1 min-w-0 bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-fuchsia-500 placeholder:text-zinc-600 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddTag(tagInput)}
                      className="shrink-0 px-3.5 py-1.5 rounded text-xs font-mono font-medium flex items-center gap-1.5 bg-fuchsia-950/60 hover:bg-fuchsia-900/80 text-fuchsia-300 border border-fuchsia-600 hover:border-fuchsia-400 active:scale-95 transition-all shadow-sm"
                    >
                      <FaPlus size={9} />
                      <span>Añadir</span>
                    </button>
                  </div>

                  {/* Desplegable de tags sugeridas */}
                  <div className="w-full">
                    <select
                      value=""
                      onChange={(e) => {
                        if (e.target.value) {
                          handleAddTag(e.target.value);
                        }
                      }}
                      className="w-full bg-black/60 border border-zinc-800 rounded px-2.5 py-1.5 text-xs text-zinc-400 focus:outline-none focus:border-fuchsia-500"
                    >
                      <option value="">-- O seleccionar tag sugerida del desplegable --</option>
                      {availableTags.map((tag) => {
                        const isAdded = activeProject.gameTypes?.includes(tag);
                        return (
                          <option key={tag} value={tag} disabled={isAdded}>
                            {tag} {isAdded ? '(Añadida)' : ''}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {/* Chips de tags añadidas */}
                  <div className="flex flex-wrap gap-1.5 p-2 bg-black/40 border border-zinc-800/80 rounded min-h-[38px] items-center">
                    {activeProject.gameTypes && activeProject.gameTypes.length > 0 ? (
                      activeProject.gameTypes.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] bg-fuchsia-950/50 border border-fuchsia-700/60 text-fuchsia-300 shadow-sm"
                        >
                          <span>{tag}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveTag(tag)}
                            className="text-fuchsia-400 hover:text-red-400 transition-colors ml-0.5"
                            title={`Eliminar ${tag}`}
                          >
                            <FaTimes size={9} />
                          </button>
                        </span>
                      ))
                    ) : (
                      <span className="text-[10px] text-zinc-500 italic">
                        Sin tags. Escribe una tag y haz clic en Añadir, o elígela del desplegable.
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Plataforma de publicación y URL */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-zinc-500 font-bold flex items-center justify-between">
                    <span>Plataforma</span>
                    <span className="text-zinc-600 font-normal">Desplegable</span>
                  </label>
                  <select
                    value={
                      PLATFORM_OPTIONS.some(
                        (opt) =>
                          opt.value !== 'custom' &&
                          opt.value === activeProject.publishPlatform
                      )
                        ? activeProject.publishPlatform
                        : 'custom'
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === 'custom') {
                        if (
                          PLATFORM_OPTIONS.some(
                            (opt) => opt.value === activeProject.publishPlatform
                          )
                        ) {
                          updateCurrentProject('publishPlatform', '');
                        }
                      } else {
                        updateCurrentProject('publishPlatform', val);
                      }
                    }}
                    className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary) text-xs"
                  >
                    {PLATFORM_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  {/* Si es personalizada o no coincide con los valores estándar, mostrar input para escribir el nombre */}
                  {(!PLATFORM_OPTIONS.some(
                    (opt) =>
                      opt.value !== 'custom' &&
                      opt.value === activeProject.publishPlatform
                  )) && (
                    <input
                      type="text"
                      value={activeProject.publishPlatform || ''}
                      onChange={(e) => updateCurrentProject('publishPlatform', e.target.value)}
                      placeholder="Nombre de la plataforma personalizada..."
                      className="bg-black/70 border border-cyan-800 rounded px-2.5 py-1 text-xs text-zinc-200 focus:outline-none focus:border-(--sketch-primary) mt-1 placeholder:text-zinc-600"
                    />
                  )}
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1">
                  <label className="text-[10px] text-zinc-500 flex items-center justify-between">
                    <span>URL de Publicación</span>
                    {activeProject.publishUrl && (
                      <a
                        href={activeProject.publishUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-cyan-400 hover:underline flex items-center gap-1"
                      >
                        Abrir <FaExternalLinkAlt size={8} />
                      </a>
                    )}
                  </label>
                  <input
                    type="text"
                    value={activeProject.publishUrl || ''}
                    onChange={(e) => updateCurrentProject('publishUrl', e.target.value)}
                    placeholder="https://..."
                    className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary) text-xs"
                  />
                </div>
              </div>

              {/* Video URL */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-zinc-500">URL Video de YouTube</label>
                <input
                  type="text"
                  value={activeProject.youtubeUrl || ''}
                  onChange={(e) => updateCurrentProject('youtubeUrl', e.target.value || null)}
                  placeholder="https://youtu.be/..."
                  className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
                />
              </div>

              {/* ═══════════════════════════════════════════════════════
                  SECCIÓN DE IMÁGENES — Cover + Galería
                  ═══════════════════════════════════════════════════════ */}
              <div className="flex flex-col gap-4 mt-1">
                {/* Selector de carpeta compartido */}
                <div className="flex items-center gap-3 p-3 rounded bg-zinc-900/60 border border-zinc-800/80">
                  <FaFolderOpen className="text-amber-400 shrink-0" size={13} />
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider shrink-0">
                    Carpeta de imágenes
                  </label>
                  <select
                    value={selectedFolder}
                    onChange={(e) => setSelectedFolder(e.target.value)}
                    className="flex-1 bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="">Todas las carpetas</option>
                    {imageFolders.map((folder) => (
                      <option key={folder} value={folder}>
                        📁 {folder} ({getImagesByFolder(folder).length} imgs)
                      </option>
                    ))}
                  </select>
                </div>

                {/* ── Cover Image ─────────────────────────────── */}
                <div className="flex flex-col gap-2.5 p-3.5 rounded bg-zinc-900/40 border border-zinc-800/80">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] text-zinc-400 font-bold flex items-center gap-1.5">
                      <FaImage className="text-emerald-400" size={11} />
                      <span className="uppercase tracking-wider">Imagen de Portada (Cover)</span>
                    </label>
                    {activeProject.coverImage && (
                      <button
                        type="button"
                        onClick={() => handleSetCoverImage(null)}
                        className="text-[10px] text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
                      >
                        <FaTimes size={8} /> Quitar portada
                      </button>
                    )}
                  </div>

                  {/* Vista previa del cover actual */}
                  {activeProject.coverImage && (
                    <div className="relative w-full max-w-xs rounded overflow-hidden border border-emerald-700/40 shadow-lg">
                      <img
                        src={typeof activeProject.coverImage === 'string' ? activeProject.coverImage : activeProject.coverImage}
                        alt="Cover preview"
                        className="w-full h-auto object-cover max-h-40"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                      <span className="absolute bottom-0 left-0 right-0 bg-black/70 text-[9px] text-emerald-300 px-2 py-0.5 text-center truncate">
                        Portada actual
                      </span>
                    </div>
                  )}

                  {/* Selector visual de cover: miniaturas clickeables */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-zinc-500">
                      {selectedFolder ? `Imágenes en "${selectedFolder}"` : 'Todas las imágenes disponibles'} — clic para usar como portada
                    </span>
                    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-1.5 max-h-40 overflow-y-auto p-1.5 bg-black/40 border border-zinc-800/80 rounded">
                      {folderImages.map((img) => {
                        const isSelected =
                          activeProject.coverImage === img.url ||
                          activeProject.coverImage === img.path;
                        return (
                          <button
                            key={img.path}
                            type="button"
                            onClick={() => handleSetCoverImage(img.url)}
                            className={`relative group rounded overflow-hidden border-2 transition-all aspect-square ${
                              isSelected
                                ? 'border-emerald-400 ring-2 ring-emerald-400/40 shadow-[0_0_8px_rgba(52,211,153,0.3)]'
                                : 'border-zinc-700 hover:border-zinc-500'
                            }`}
                            title={`${img.folder}/${img.name}`}
                          >
                            <img
                              src={img.url}
                              alt={img.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                            {isSelected && (
                              <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                                <FaCheck className="text-emerald-300" size={14} />
                              </div>
                            )}
                            <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-[7px] text-zinc-300 px-1 py-0.5 truncate opacity-0 group-hover:opacity-100 transition-opacity">
                              {img.name}
                            </div>
                          </button>
                        );
                      })}
                      {folderImages.length === 0 && (
                        <span className="col-span-full text-[10px] text-zinc-500 italic p-2 text-center">
                          No hay imágenes en esta carpeta.
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* ── Galería de Imágenes (images[]) ─────────────── */}
                <div className="flex flex-col gap-2.5 p-3.5 rounded bg-zinc-900/40 border border-zinc-800/80">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] text-zinc-400 font-bold flex items-center gap-1.5">
                      <FaImages className="text-violet-400" size={11} />
                      <span className="uppercase tracking-wider">Galería de Imágenes</span>
                    </label>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      {activeProject.images?.length || 0} imágenes
                    </span>
                  </div>

                  {/* Imágenes actualmente en la galería */}
                  {activeProject.images && activeProject.images.length > 0 && (
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] text-zinc-500">
                        Imágenes en la galería (arrastra los botones ◀▶ para reordenar):
                      </span>
                      <div className="flex flex-wrap gap-2 p-2 bg-black/40 border border-zinc-800/80 rounded min-h-[60px]">
                        {activeProject.images.map((imgUrl, index) => (
                          <div
                            key={`${imgUrl}-${index}`}
                            className="relative group rounded overflow-hidden border-2 border-violet-700/60 w-20 h-20 shrink-0"
                          >
                            <img
                              src={typeof imgUrl === 'string' ? imgUrl : imgUrl}
                              alt={`Gallery ${index + 1}`}
                              className="w-full h-full object-cover"
                              loading="lazy"
                              onError={(e) => { e.target.src = ''; e.target.alt = '?'; }}
                            />
                            {/* Controles sobre la miniatura */}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1">
                              <span className="text-[8px] text-violet-300 font-mono">#{index + 1}</span>
                              <div className="flex items-center gap-1">
                                {index > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => handleReorderGalleryImage(index, index - 1)}
                                    className="text-[10px] text-zinc-300 hover:text-white bg-zinc-700 rounded px-1"
                                    title="Mover antes"
                                  >
                                    ◀
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleRemoveGalleryImage(imgUrl)}
                                  className="text-red-400 hover:text-red-300 bg-zinc-800 rounded p-0.5"
                                  title="Quitar de la galería"
                                >
                                  <FaTimes size={9} />
                                </button>
                                {index < (activeProject.images?.length || 0) - 1 && (
                                  <button
                                    type="button"
                                    onClick={() => handleReorderGalleryImage(index, index + 1)}
                                    className="text-[10px] text-zinc-300 hover:text-white bg-zinc-700 rounded px-1"
                                    title="Mover después"
                                  >
                                    ▶
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Selector para añadir imágenes a la galería */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-zinc-500">
                      {selectedFolder ? `Imágenes en "${selectedFolder}"` : 'Todas las imágenes disponibles'} — clic para añadir a la galería
                    </span>
                    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-1.5 max-h-40 overflow-y-auto p-1.5 bg-black/40 border border-zinc-800/80 rounded">
                      {folderImages.map((img) => {
                        const isInGallery = (activeProject.images || []).includes(img.url);
                        return (
                          <button
                            key={img.path}
                            type="button"
                            onClick={() => {
                              if (isInGallery) {
                                handleRemoveGalleryImage(img.url);
                              } else {
                                handleAddGalleryImage(img.url);
                              }
                            }}
                            className={`relative group rounded overflow-hidden border-2 transition-all aspect-square ${
                              isInGallery
                                ? 'border-violet-400 ring-2 ring-violet-400/40 shadow-[0_0_8px_rgba(139,92,246,0.3)]'
                                : 'border-zinc-700 hover:border-zinc-500'
                            }`}
                            title={`${img.folder}/${img.name}${isInGallery ? ' (en galería — clic para quitar)' : ''}`}
                          >
                            <img
                              src={img.url}
                              alt={img.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                            {isInGallery && (
                              <div className="absolute inset-0 bg-violet-500/20 flex items-center justify-center">
                                <FaCheck className="text-violet-300" size={14} />
                              </div>
                            )}
                            <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-[7px] text-zinc-300 px-1 py-0.5 truncate opacity-0 group-hover:opacity-100 transition-opacity">
                              {img.name}
                            </div>
                          </button>
                        );
                      })}
                      {folderImages.length === 0 && (
                        <span className="col-span-full text-[10px] text-zinc-500 italic p-2 text-center">
                          No hay imágenes en esta carpeta.
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Detalles Extendidos con el nuevo ProjectRichEditor */}
              <div className="flex flex-col gap-1.5 mt-2">
                <label className="text-[10px] text-zinc-400 font-bold flex items-center justify-between">
                  <span>Detalles Extendidos (con sistema de textos destacados)</span>
                  <span className="text-zinc-500 font-normal">
                    Usa los botones superiores para poner negritas en cian o subtítulos en magenta fácilmente
                  </span>
                </label>

                <ProjectRichEditor
                  key={activeProject.id}
                  value={activeProject.extendedDetails || ''}
                  onChange={(val) => updateCurrentProject('extendedDetails', val)}
                />
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-zinc-500">
              Selecciona un proyecto de la lista para editarlo.
            </div>
          )}
        </div>
      </div>

      {/* Modal para copiar fragmento */}
      <SnippetModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        fileName="src/data/projectsData.js"
        snippetCode={modalSnippet}
      />
    </div>
  );
}
