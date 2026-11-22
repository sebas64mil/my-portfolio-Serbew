import React, { useState } from 'react';
import SnippetModal from './SnippetModal';
import ProjectRichEditor from './ProjectRichEditor';
import { formatItemSnippet, copyToClipboard } from '../utils/storage';
import { FaPlus, FaTrash, FaCopy, FaCode, FaExternalLinkAlt, FaGamepad, FaGlobe, FaCogs, FaCheck } from 'react-icons/fa';

export default function ProjectsEditor({ data = { webProjects: [], gameProjects: [], systemsProjects: [] }, onChange }) {
  const [activeCategory, setActiveCategory] = useState('gameProjects'); // 'gameProjects' | 'webProjects' | 'systemsProjects'
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // Modal de snippet
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSnippet, setModalSnippet] = useState('');
  const [modalTitle, setModalTitle] = useState('');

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

              {/* Herramientas (Tools) y Tipos de juego / Tags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-zinc-500">
                    Herramientas / Tools (separadas por coma)
                  </label>
                  <input
                    type="text"
                    value={activeProject.tools?.join(', ') || ''}
                    onChange={(e) =>
                      updateCurrentProject(
                        'tools',
                        e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      )
                    }
                    placeholder="Unity, C#, Photoshop"
                    className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-zinc-500">
                    Etiquetas / GameTypes (separadas por coma)
                  </label>
                  <input
                    type="text"
                    value={activeProject.gameTypes?.join(', ') || ''}
                    onChange={(e) =>
                      updateCurrentProject(
                        'gameTypes',
                        e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      )
                    }
                    placeholder="2D, Jam, Minijuegos"
                    className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
                  />
                </div>
              </div>

              {/* Plataforma de publicación y URL */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-zinc-500">Plataforma</label>
                  <input
                    type="text"
                    value={activeProject.publishPlatform || ''}
                    onChange={(e) => updateCurrentProject('publishPlatform', e.target.value)}
                    placeholder="itchio / WordPress / GitHub"
                    className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
                  />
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
                    className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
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
