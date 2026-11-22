import React, { useState } from 'react';
import SnippetModal from './SnippetModal';
import { formatItemSnippet, copyToClipboard } from '../utils/storage';
import { FaPlus, FaTrash, FaCopy, FaCode, FaCheckCircle, FaCircle, FaYoutube, FaCheck } from 'react-icons/fa';

export default function RoadmapEditor({ data = [], onChange }) {
  const [selectedRoadmapId, setSelectedRoadmapId] = useState(data[0]?.id || null);
  const [copiedId, setCopiedId] = useState(null);

  // Modal de snippet
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSnippet, setModalSnippet] = useState('');
  const [modalTitle, setModalTitle] = useState('');

  const activeRoadmap = data.find((r) => r.id === selectedRoadmapId) || data[0];

  const updateCurrentRoadmap = (field, value) => {
    if (!activeRoadmap) return;
    const updated = data.map((r) => {
      if (r.id === activeRoadmap.id) {
        return { ...r, [field]: value };
      }
      return r;
    });
    onChange(updated);
  };

  const handleAddRoadmap = () => {
    const id = `roadmap-${Date.now()}`;
    const newRoadmap = {
      id,
      title: 'Nuevo Roadmap',
      tag: 'Mecánicas',
      description: 'Descripción del objetivo de este roadmap...',
      nodes: [
        {
          id: 'nodo-1',
          label: 'Primer hito o mecánica',
          desc: 'Detalle de lo que se va a implementar...',
          completed: false,
          videoUrl: '',
        },
      ],
    };
    const updated = [...data, newRoadmap];
    onChange(updated);
    setSelectedRoadmapId(id);
  };

  const handleDeleteRoadmap = (id) => {
    if (data.length <= 1) {
      alert('Debe haber al menos un roadmap.');
      return;
    }
    const updated = data.filter((r) => r.id !== id);
    onChange(updated);
    if (selectedRoadmapId === id) {
      setSelectedRoadmapId(updated[0]?.id || null);
    }
  };

  // Node handlers
  const handleUpdateNode = (nodeIndex, field, value) => {
    const updatedNodes = [...(activeRoadmap.nodes || [])];
    updatedNodes[nodeIndex] = { ...updatedNodes[nodeIndex], [field]: value };
    updateCurrentRoadmap('nodes', updatedNodes);
  };

  const handleAddNode = () => {
    const id = `node-${Date.now()}`;
    const updatedNodes = [
      ...(activeRoadmap.nodes || []),
      {
        id,
        label: 'Nueva Mecánica / Hito',
        desc: 'Descripción de la tarea o mecánica...',
        completed: false,
        videoUrl: '',
      },
    ];
    updateCurrentRoadmap('nodes', updatedNodes);
  };

  const handleDeleteNode = (nodeIndex) => {
    const updatedNodes = (activeRoadmap.nodes || []).filter((_, i) => i !== nodeIndex);
    updateCurrentRoadmap('nodes', updatedNodes);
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
    <div className="flex flex-col gap-6 max-w-5xl font-mono text-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
        <div>
          <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
            <span>Editor de Roadmaps (Rutas de Mecánicas y Aprendizaje)</span>
            <span className="text-[10px] text-zinc-500 font-normal">
              (Almacenados en <code className="text-cyan-400">src/data/roadmapData.js</code>)
            </span>
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Organiza ramas temáticas y sus hitos de progreso técnicos o audiovisuales.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddRoadmap}
          className="sketch-btn py-1.5 px-3.5 text-xs flex items-center gap-1.5 bg-(--sketch-primary)/20 text-(--sketch-primary) border-(--sketch-primary)"
        >
          <FaPlus size={10} /> Añadir Roadmap
        </button>
      </div>

      {/* Tabs de Roadmaps */}
      <div className="flex flex-wrap items-center gap-2">
        {data.map((r) => {
          const isActive = activeRoadmap?.id === r.id;
          return (
            <div key={r.id} className="flex items-center">
              <button
                type="button"
                onClick={() => setSelectedRoadmapId(r.id)}
                className={`px-3.5 py-2 rounded-l text-xs font-mono transition-colors ${
                  isActive
                    ? 'bg-(--sketch-primary)/20 text-(--sketch-primary) border border-(--sketch-primary)/60'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {r.title || r.id} ({r.nodes?.length || 0})
              </button>
              <button
                type="button"
                onClick={() => handleDeleteRoadmap(r.id)}
                className="px-2 py-2 rounded-r bg-zinc-900 border border-l-0 border-zinc-800 text-zinc-500 hover:text-red-400 text-xs"
                title="Eliminar roadmap"
              >
                <FaTrash size={10} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Formulario del Roadmap seleccionado */}
      {activeRoadmap && (
        <div className="flex flex-col gap-5 p-5 bg-zinc-950/90 border border-zinc-800 rounded">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="text-xs font-bold text-(--sketch-primary)">
              Configuración de Rama: {activeRoadmap.title}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  handleQuickCopy(activeRoadmap, 'roadmap', `rm-${activeRoadmap.id}`)
                }
                className="px-2.5 py-1 rounded border border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-cyan-300 text-[11px] flex items-center gap-1.5"
                title="Copiar objeto completo del roadmap"
              >
                {copiedId === `rm-${activeRoadmap.id}` ? (
                  <FaCheck size={10} className="text-emerald-400" />
                ) : (
                  <FaCopy size={10} />
                )}
                <span>Copiar Roadmap</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleOpenSnippetModal(
                    activeRoadmap,
                    'roadmap',
                    `Fragmento de Roadmap: ${activeRoadmap.title}`,
                  )
                }
                className="sketch-btn py-1 px-3 text-[11px] flex items-center gap-1.5"
              >
                <FaCode size={10} /> Ver fragmento para roadmapData.js
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 flex flex-col gap-1">
              <label className="text-[10px] text-zinc-500">Título de la Ruta</label>
              <input
                type="text"
                value={activeRoadmap.title || ''}
                onChange={(e) => updateCurrentRoadmap('title', e.target.value)}
                className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-zinc-500">Etiqueta / Tag</label>
              <input
                type="text"
                value={activeRoadmap.tag || ''}
                onChange={(e) => updateCurrentRoadmap('tag', e.target.value)}
                className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-fuchsia-400 focus:outline-none focus:border-(--sketch-secondary)"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-zinc-500">Descripción</label>
            <textarea
              rows={2}
              value={activeRoadmap.description || ''}
              onChange={(e) => updateCurrentRoadmap('description', e.target.value)}
              className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-zinc-300 focus:outline-none focus:border-(--sketch-primary)"
            />
          </div>

          {/* Lista de Nodos / Hitos */}
          <div className="flex flex-col gap-3 mt-2">
            <div className="flex items-center justify-between border-t border-zinc-800 pt-3">
              <label className="text-xs text-zinc-300 font-bold">
                Nodos e Hitos de progreso: ({activeRoadmap.nodes?.length || 0})
              </label>

              <button
                type="button"
                onClick={handleAddNode}
                className="sketch-btn py-1 px-3 text-xs flex items-center gap-1.5"
              >
                <FaPlus size={10} /> Añadir Hito / Nodo
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {(activeRoadmap.nodes || []).map((node, i) => {
                const isNodeCopied = copiedId === `node-${node.id || i}`;

                return (
                  <div
                    key={node.id || i}
                    className="p-3 bg-zinc-900/90 border border-zinc-800 rounded flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      {/* Estado Completado / Pendiente */}
                      <button
                        type="button"
                        onClick={() => handleUpdateNode(i, 'completed', !node.completed)}
                        className={`px-2.5 py-1 rounded border text-[11px] flex items-center gap-1.5 transition-colors ${
                          node.completed
                            ? 'border-emerald-500 bg-emerald-950/30 text-emerald-400'
                            : 'border-zinc-700 bg-black/40 text-zinc-400'
                        }`}
                      >
                        {node.completed ? <FaCheckCircle size={10} /> : <FaCircle size={9} />}
                        <span>{node.completed ? 'Completado' : 'Pendiente'}</span>
                      </button>

                      <input
                        type="text"
                        value={node.label || ''}
                        onChange={(e) => handleUpdateNode(i, 'label', e.target.value)}
                        placeholder="Nombre del hito..."
                        className="flex-1 bg-black/70 border border-zinc-700 rounded px-2.5 py-1 text-xs text-zinc-200 font-bold focus:outline-none focus:border-(--sketch-primary)"
                      />

                      {/* Botones de snippet por nodo individual */}
                      <button
                        type="button"
                        onClick={() =>
                          handleQuickCopy(node, 'roadmapNode', `node-${node.id || i}`)
                        }
                        className={`p-1.5 rounded border transition-colors ${
                          isNodeCopied
                            ? 'border-emerald-500 text-emerald-400 bg-emerald-950/40'
                            : 'border-zinc-700 text-zinc-400 hover:text-cyan-300'
                        }`}
                        title="Copiar snippet individual de este nodo"
                      >
                        {isNodeCopied ? <FaCheck size={11} /> : <FaCopy size={11} />}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleOpenSnippetModal(
                            node,
                            'roadmapNode',
                            `Fragmento de Nodo: ${node.label}`,
                          )
                        }
                        className="p-1.5 rounded border border-zinc-700 text-zinc-400 hover:text-white"
                        title="Ver fragmento de código"
                      >
                        <FaCode size={11} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteNode(i)}
                        className="p-1.5 text-red-400 hover:text-red-300 rounded"
                        title="Eliminar nodo"
                      >
                        <FaTrash size={11} />
                      </button>
                    </div>

                    <textarea
                      rows={2}
                      value={node.desc || ''}
                      onChange={(e) => handleUpdateNode(i, 'desc', e.target.value)}
                      placeholder="Descripción del efecto, mecánica o logro..."
                      className="bg-black/50 border border-zinc-700 rounded px-2.5 py-1 text-xs text-zinc-300 focus:outline-none focus:border-(--sketch-primary)"
                    />

                    <div className="flex items-center gap-2">
                      <FaYoutube className="text-red-500 shrink-0" size={13} />
                      <input
                        type="text"
                        value={node.videoUrl || ''}
                        onChange={(e) => handleUpdateNode(i, 'videoUrl', e.target.value)}
                        placeholder="URL de YouTube (opcional, ej: https://youtu.be/...)"
                        className="flex-1 bg-black/60 border border-zinc-700 rounded px-2.5 py-1 text-[11px] text-zinc-300 focus:outline-none focus:border-(--sketch-primary)"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Modal para copiar fragmento */}
      <SnippetModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        fileName="src/data/roadmapData.js"
        snippetCode={modalSnippet}
      />
    </div>
  );
}
