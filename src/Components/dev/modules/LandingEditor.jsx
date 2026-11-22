import React, { useState } from 'react';
import AboutRichEditor from './AboutRichEditor';
import SnippetModal from './SnippetModal';
import { formatItemSnippet, copyToClipboard } from '../utils/storage';
import { FaTrash, FaPlus, FaYoutube, FaCopy, FaCode, FaCheck } from 'react-icons/fa';

export default function LandingEditor({ data, onChange }) {
  const [activeSubtab, setActiveSubtab] = useState('hero');
  const [copiedId, setCopiedId] = useState(null);

  // Modal de snippet
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSnippet, setModalSnippet] = useState('');
  const [modalTitle, setModalTitle] = useState('');

  const updateSection = (section, values) => {
    onChange({
      ...data,
      [section]: {
        ...data[section],
        ...values,
      },
    });
  };

  // Handlers para colecciones (Stats, Goals, Education)
  const handleStatChange = (index, field, value) => {
    const list = [...(data.statistics || [])];
    list[index] = { ...list[index], [field]: field === 'value' ? Number(value) || 0 : value };
    onChange({ ...data, statistics: list });
  };

  const handleAddStat = () => {
    const id = `stat-${Date.now()}`;
    const list = [...(data.statistics || []), { id, label: 'Nueva Estadística', value: 0 }];
    onChange({ ...data, statistics: list });
  };

  const handleDeleteStat = (index) => {
    const list = (data.statistics || []).filter((_, i) => i !== index);
    onChange({ ...data, statistics: list });
  };

  const handleGoalChange = (index, field, value) => {
    const list = [...(data.goals || [])];
    list[index] = { ...list[index], [field]: value };
    onChange({ ...data, goals: list });
  };

  const handleAddGoal = () => {
    const id = `goal-${Date.now()}`;
    const list = [...(data.goals || []), { id, title: 'Nueva Meta', desc: 'Descripción...', priority: 'Media' }];
    onChange({ ...data, goals: list });
  };

  const handleDeleteGoal = (index) => {
    const list = (data.goals || []).filter((_, i) => i !== index);
    onChange({ ...data, goals: list });
  };

  const handleEduChange = (index, field, value) => {
    const list = [...(data.education || [])];
    list[index] = { ...list[index], [field]: value };
    onChange({ ...data, education: list });
  };

  const handleAddEdu = () => {
    const id = `edu-${Date.now()}`;
    const list = [
      ...(data.education || []),
      { id, institution: 'Institución', program: 'Programa Académico', date: 'Año - Año', desc: 'Descripción...' },
    ];
    onChange({ ...data, education: list });
  };

  const handleDeleteEdu = (index) => {
    const list = (data.education || []).filter((_, i) => i !== index);
    onChange({ ...data, education: list });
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
    <div className="flex flex-col gap-6 max-w-4xl font-mono text-xs">
      {/* Subtabs de navegación */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-3">
        {[
          { id: 'hero', label: '1. Hero' },
          { id: 'about', label: '2. Sobre mí' },
          { id: 'featured', label: '3. Proyectos Destacados' },
          { id: 'stats', label: '4. Estadísticas' },
          { id: 'goals', label: '5. Metas' },
          { id: 'education', label: '6. Educación' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSubtab(tab.id)}
            className={`px-3 py-1.5 rounded text-xs font-mono transition-colors ${
              activeSubtab === tab.id
                ? 'bg-(--sketch-primary)/20 text-(--sketch-primary) border border-(--sketch-primary)/60'
                : 'text-zinc-400 hover:text-white border border-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 1. HERO */}
      {activeSubtab === 'hero' && (
        <div className="flex flex-col gap-4 max-w-2xl">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-zinc-500">Nickname / Nombre</label>
            <input
              type="text"
              value={data.hero?.nickname || ''}
              onChange={(e) => updateSection('hero', { nickname: e.target.value })}
              className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-zinc-500">Slogan principal</label>
            <input
              type="text"
              value={data.hero?.slogan || ''}
              onChange={(e) => updateSection('hero', { slogan: e.target.value })}
              className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-zinc-500">Descripción del Hero</label>
            <textarea
              rows={3}
              value={data.hero?.description || ''}
              onChange={(e) => updateSection('hero', { description: e.target.value })}
              className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
            />
          </div>

          {/* Previsualización Hero Card */}
          <div className="mt-4 p-6 rounded border border-dashed border-(--sketch-primary)/40 bg-[#050508]/90 text-center">
            <span className="text-[10px] uppercase font-mono text-zinc-500 block mb-2">Vista previa Hero:</span>
            <h2 className="font-sketch text-3xl text-(--sketch-primary)">{data.hero?.slogan}</h2>
            <p className="font-mono text-xs text-zinc-400 mt-3">{data.hero?.description}</p>
          </div>
        </div>
      )}

      {/* 2. ABOUT */}
      {activeSubtab === 'about' && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5 max-w-sm">
            <label className="text-[10px] text-zinc-500">Título de About</label>
            <input
              type="text"
              value={data.about?.title || ''}
              onChange={(e) => updateSection('about', { title: e.target.value })}
              className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
            />
          </div>

          <div>
            <label className="text-xs text-zinc-300 block mb-2 font-bold">
              Segmentos de texto enriquecido (RichText):
            </label>
            <AboutRichEditor
              segments={data.about?.description || []}
              onChange={(newDesc) => updateSection('about', { description: newDesc })}
            />
          </div>
        </div>
      )}

      {/* 3. FEATURED PROJECTS */}
      {activeSubtab === 'featured' && (
        <div className="flex flex-col gap-4 max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-zinc-500">Título de sección</label>
              <input
                type="text"
                value={data.featured?.sectionTitle || ''}
                onChange={(e) => updateSection('featured', { sectionTitle: e.target.value })}
                className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-zinc-500">Título de la tarjeta</label>
              <input
                type="text"
                value={data.featured?.title || ''}
                onChange={(e) => updateSection('featured', { title: e.target.value })}
                className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-zinc-500">Descripción</label>
            <textarea
              rows={4}
              value={data.featured?.description || ''}
              onChange={(e) => updateSection('featured', { description: e.target.value })}
              className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-zinc-500">Texto del Botón (CTA)</label>
              <input
                type="text"
                value={data.featured?.buttonText || ''}
                onChange={(e) => updateSection('featured', { buttonText: e.target.value })}
                className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-zinc-500">Enlace de destino (URL)</label>
              <input
                type="text"
                value={data.featured?.buttonUrl || ''}
                onChange={(e) => updateSection('featured', { buttonUrl: e.target.value })}
                className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-zinc-500 flex items-center gap-1.5">
              <FaYoutube className="text-red-500" /> URL del video de YouTube
            </label>
            <input
              type="text"
              value={data.featured?.youtubeUrl || ''}
              onChange={(e) => updateSection('featured', { youtubeUrl: e.target.value })}
              className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
              placeholder="https://youtu.be/..."
            />
          </div>
        </div>
      )}

      {/* 4. STATISTICS */}
      {activeSubtab === 'stats' && (
        <div className="flex flex-col gap-4 max-w-2xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="text-xs text-zinc-400">
              Contadores numéricos animados en la landing:
            </span>
            <button
              type="button"
              onClick={handleAddStat}
              className="sketch-btn text-xs py-1.5 px-3 flex items-center gap-1.5 bg-(--sketch-primary)/20 text-(--sketch-primary) border-(--sketch-primary)"
            >
              <FaPlus size={10} /> Añadir Estadística
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {(data.statistics || []).map((stat, i) => {
              const isCopied = copiedId === `stat-${stat.id || i}`;
              return (
                <div
                  key={stat.id || i}
                  className="flex items-center gap-3 p-3 bg-zinc-900/90 border border-zinc-800 rounded hover:border-zinc-700 transition-colors"
                >
                  <div className="flex flex-col gap-1 w-28">
                    <label className="text-[10px] text-zinc-500">Valor</label>
                    <input
                      type="number"
                      value={stat.value}
                      onChange={(e) => handleStatChange(i, 'value', e.target.value)}
                      className="bg-black/70 border border-zinc-700 rounded px-2 py-1 text-sm text-cyan-400 font-mono text-center focus:outline-none focus:border-(--sketch-primary)"
                    />
                  </div>

                  <div className="flex-1 flex flex-col gap-1">
                    <label className="text-[10px] text-zinc-500">Etiqueta</label>
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => handleStatChange(i, 'label', e.target.value)}
                      className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1 text-xs text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
                    />
                  </div>

                  <div className="flex items-center gap-1 mt-4">
                    <button
                      type="button"
                      onClick={() => handleQuickCopy(stat, 'stat', `stat-${stat.id || i}`)}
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
                        handleOpenSnippetModal(
                          stat,
                          'stat',
                          `Fragmento de Estadística: ${stat.label}`,
                        )
                      }
                      className="p-1.5 rounded border border-zinc-700 text-zinc-400 hover:text-white"
                      title="Ver fragmento de código"
                    >
                      <FaCode size={11} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteStat(i)}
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
      )}

      {/* 5. GOALS */}
      {activeSubtab === 'goals' && (
        <div className="flex flex-col gap-4 max-w-2xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="text-xs text-zinc-400">
              Objetivos y metas personales/profesionales:
            </span>
            <button
              type="button"
              onClick={handleAddGoal}
              className="sketch-btn text-xs py-1.5 px-3 flex items-center gap-1.5 bg-(--sketch-primary)/20 text-(--sketch-primary) border-(--sketch-primary)"
            >
              <FaPlus size={10} /> Añadir Meta
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {(data.goals || []).map((goal, i) => {
              const isCopied = copiedId === `goal-${goal.id || i}`;
              return (
                <div
                  key={goal.id || i}
                  className="p-3 bg-zinc-900/90 border border-zinc-800 rounded flex flex-col gap-2.5 hover:border-zinc-700 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <input
                      type="text"
                      value={goal.title}
                      onChange={(e) => handleGoalChange(i, 'title', e.target.value)}
                      className="flex-1 bg-black/70 border border-zinc-700 rounded px-2.5 py-1.5 text-xs font-bold text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
                      placeholder="Título de la meta..."
                    />

                    <select
                      value={goal.priority}
                      onChange={(e) => handleGoalChange(i, 'priority', e.target.value)}
                      className="bg-black border border-zinc-700 rounded px-2 py-1.5 text-xs text-zinc-200 focus:outline-none"
                    >
                      <option value="Alta">Prioridad Alta</option>
                      <option value="Media">Prioridad Media</option>
                      <option value="Baja">Prioridad Baja</option>
                    </select>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleQuickCopy(goal, 'goal', `goal-${goal.id || i}`)}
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
                          handleOpenSnippetModal(
                            goal,
                            'goal',
                            `Fragmento de Meta: ${goal.title}`,
                          )
                        }
                        className="p-1.5 rounded border border-zinc-700 text-zinc-400 hover:text-white"
                        title="Ver fragmento de código"
                      >
                        <FaCode size={11} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteGoal(i)}
                        className="p-1.5 text-red-400 hover:text-red-300 rounded"
                        title="Eliminar"
                      >
                        <FaTrash size={11} />
                      </button>
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    value={goal.desc}
                    onChange={(e) => handleGoalChange(i, 'desc', e.target.value)}
                    className="bg-black/50 border border-zinc-700 rounded px-2.5 py-1 text-xs text-zinc-300 focus:outline-none focus:border-(--sketch-primary)"
                    placeholder="Descripción de la meta..."
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 6. EDUCATION */}
      {activeSubtab === 'education' && (
        <div className="flex flex-col gap-4 max-w-2xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="text-xs text-zinc-400">
              Historial de formación académica y educación:
            </span>
            <button
              type="button"
              onClick={handleAddEdu}
              className="sketch-btn text-xs py-1.5 px-3 flex items-center gap-1.5 bg-(--sketch-primary)/20 text-(--sketch-primary) border-(--sketch-primary)"
            >
              <FaPlus size={10} /> Añadir Educación
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {(data.education || []).map((edu, i) => {
              const isCopied = copiedId === `edu-${edu.id || i}`;
              return (
                <div
                  key={edu.id || i}
                  className="p-3 bg-zinc-900/90 border border-zinc-800 rounded flex flex-col gap-2.5 hover:border-zinc-700 transition-colors"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => handleEduChange(i, 'institution', e.target.value)}
                      className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1 text-xs text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
                      placeholder="Institución..."
                    />
                    <input
                      type="text"
                      value={edu.program}
                      onChange={(e) => handleEduChange(i, 'program', e.target.value)}
                      className="bg-black/70 border border-zinc-700 rounded px-2.5 py-1 text-xs text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
                      placeholder="Programa / Carrera..."
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={edu.date}
                      onChange={(e) => handleEduChange(i, 'date', e.target.value)}
                      className="w-36 bg-black/70 border border-zinc-700 rounded px-2.5 py-1 text-xs text-zinc-300 focus:outline-none focus:border-(--sketch-primary)"
                      placeholder="Fechas (ej: 2022 - 2026)"
                    />
                    <input
                      type="text"
                      value={edu.desc}
                      onChange={(e) => handleEduChange(i, 'desc', e.target.value)}
                      className="flex-1 bg-black/70 border border-zinc-700 rounded px-2.5 py-1 text-xs text-zinc-300 focus:outline-none focus:border-(--sketch-primary)"
                      placeholder="Descripción complementaria..."
                    />

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleQuickCopy(edu, 'education', `edu-${edu.id || i}`)}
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
                          handleOpenSnippetModal(
                            edu,
                            'education',
                            `Fragmento de Educación: ${edu.institution}`,
                          )
                        }
                        className="p-1.5 rounded border border-zinc-700 text-zinc-400 hover:text-white"
                        title="Ver fragmento de código"
                      >
                        <FaCode size={11} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteEdu(i)}
                        className="p-1.5 text-red-400 hover:text-red-300 rounded"
                        title="Eliminar"
                      >
                        <FaTrash size={11} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Modal para copiar fragmento */}
      <SnippetModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        fileName="src/data/content/landing.js"
        snippetCode={modalSnippet}
      />
    </div>
  );
}
