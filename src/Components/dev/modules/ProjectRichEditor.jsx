import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  FaBold,
  FaHeading,
  FaListUl,
  FaPlus,
  FaTrash,
  FaArrowUp,
  FaArrowDown,
  FaEye,
  FaPen,
  FaPuzzlePiece,
  FaSmile,
} from 'react-icons/fa';

let blockIdCounter = 0;
function generateBlockId() {
  blockIdCounter += 1;
  return `block-${blockIdCounter}`;
}

/**
 * Convierte un texto markdown plano en una colección de bloques estructurados.
 */
function parseMarkdownToBlocks(markdown = '') {
  if (!markdown || !markdown.trim()) {
    return [
      {
        id: generateBlockId(),
        type: 'paragraph',
        segments: [{ text: 'Descripción del proyecto...', bold: false }],
      },
    ];
  }

  const lines = markdown.split('\n');
  const blocks = [];
  let currentList = null;
  let currentParaSegments = [];

  const flushParagraph = () => {
    if (currentParaSegments.length > 0) {
      blocks.push({
        id: generateBlockId(),
        type: 'paragraph',
        segments: [...currentParaSegments],
      });
      currentParaSegments = [];
    }
  };

  const flushList = () => {
    if (currentList && currentList.items.length > 0) {
      blocks.push({
        id: generateBlockId(),
        type: 'list',
        items: [...currentList.items],
      });
      currentList = null;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    // Encabezado H3 (Subtítulo magenta)
    if (trimmed.startsWith('### ')) {
      flushParagraph();
      flushList();
      blocks.push({
        id: generateBlockId(),
        type: 'heading',
        level: 'h3',
        text: trimmed.replace(/^###\s+/, ''),
      });
      continue;
    }

    // Encabezado H4 (Sección técnica cian)
    if (trimmed.startsWith('#### ')) {
      flushParagraph();
      flushList();
      blocks.push({
        id: generateBlockId(),
        type: 'heading',
        level: 'h4',
        text: trimmed.replace(/^####\s+/, ''),
      });
      continue;
    }

    // Viñeta de lista (- item)
    if (trimmed.startsWith('- ')) {
      flushParagraph();
      if (!currentList) {
        currentList = { items: [] };
      }
      const itemContent = trimmed.replace(/^-\s+/, '');
      currentList.items.push(itemContent);
      continue;
    }

    // Si es texto de párrafo común, parseamos segmentos en negrita (**texto**)
    flushList();
    const parts = trimmed.split(/(\*\*[^*]+\*\*)/g);
    for (const part of parts) {
      if (!part) continue;
      if (part.startsWith('**') && part.endsWith('**')) {
        currentParaSegments.push({
          text: part.slice(2, -2),
          bold: true,
        });
      } else {
        currentParaSegments.push({
          text: part,
          bold: false,
        });
      }
    }
  }

  flushParagraph();
  flushList();

  return blocks.length > 0
    ? blocks
    : [
        {
          id: 'block-default',
          type: 'paragraph',
          segments: [{ text: markdown, bold: false }],
        },
      ];
}

/**
 * Convierte los bloques estructurados de vuelta a texto Markdown estándar.
 */
function serializeBlocksToMarkdown(blocks = []) {
  const parts = [];

  for (const block of blocks) {
    if (block.type === 'heading') {
      const prefix = block.level === 'h3' ? '### ' : '#### ';
      parts.push(`${prefix}${block.text}`);
    } else if (block.type === 'paragraph') {
      const line = (block.segments || [])
        .map((seg) => (seg.bold ? `**${seg.text}**` : seg.text))
        .join('');
      if (line.trim()) {
        parts.push(line);
      }
    } else if (block.type === 'list') {
      const listLines = (block.items || []).map((it) => `- ${it}`).join('\n');
      if (listLines.trim()) {
        parts.push(listLines);
      }
    }
  }

  return parts.join('\n\n');
}

export default function ProjectRichEditor({ value = '', onChange }) {
  // Pestaña principal: 'blocks' (Constructor visual por pedazos), 'text' (Texto libre), 'preview' (Vista previa)
  const [activeTab, setActiveTab] = useState('blocks');
  const [blocks, setBlocks] = useState(() => parseMarkdownToBlocks(value));

  const updateBlocksAndEmit = (newBlocks) => {
    setBlocks(newBlocks);
    const compiled = serializeBlocksToMarkdown(newBlocks);
    onChange(compiled);
  };

  // --- Handlers de Bloques ---
  const handleMoveBlock = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= blocks.length) return;
    const updated = [...blocks];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    updateBlocksAndEmit(updated);
  };

  const handleDeleteBlock = (index) => {
    const updated = blocks.filter((_, i) => i !== index);
    updateBlocksAndEmit(updated);
  };

  const handleAddHeadingBlock = (level = 'h4') => {
    const newBlock = {
      id: generateBlockId(),
      type: 'heading',
      level,
      text: level === 'h4' ? 'Nueva Sección' : 'Subtítulo',
    };
    updateBlocksAndEmit([...blocks, newBlock]);
  };

  const handleAddParagraphBlock = () => {
    const newBlock = {
      id: generateBlockId(),
      type: 'paragraph',
      segments: [
        { text: 'Texto normal... ', bold: false },
        { text: 'concepto clave', bold: true },
        { text: ' y descripción continuada.', bold: false },
      ],
    };
    updateBlocksAndEmit([...blocks, newBlock]);
  };

  const handleAddListBlock = () => {
    const newBlock = {
      id: generateBlockId(),
      type: 'list',
      items: [
        '🎮 **Mecánicas interactivas** y controles fluidos.',
        '🛠️ **Arquitectura técnica** modular y optimizada.',
      ],
    };
    updateBlocksAndEmit([...blocks, newBlock]);
  };

  // --- Handlers para contenido dentro de bloques ---
  const handleHeadingTextChange = (index, text) => {
    const updated = [...blocks];
    updated[index] = { ...updated[index], text };
    updateBlocksAndEmit(updated);
  };

  const handleHeadingLevelToggle = (index) => {
    const updated = [...blocks];
    const nextLevel = updated[index].level === 'h4' ? 'h3' : 'h4';
    updated[index] = { ...updated[index], level: nextLevel };
    updateBlocksAndEmit(updated);
  };

  // Segmentos de párrafo (igual que en About)
  const handleSegmentTextChange = (blockIndex, segIndex, text) => {
    const updated = [...blocks];
    const segs = [...updated[blockIndex].segments];
    segs[segIndex] = { ...segs[segIndex], text };
    updated[blockIndex] = { ...updated[blockIndex], segments: segs };
    updateBlocksAndEmit(updated);
  };

  const handleSegmentBoldToggle = (blockIndex, segIndex) => {
    const updated = [...blocks];
    const segs = [...updated[blockIndex].segments];
    segs[segIndex] = { ...segs[segIndex], bold: !segs[segIndex].bold };
    updated[blockIndex] = { ...updated[blockIndex], segments: segs };
    updateBlocksAndEmit(updated);
  };

  const handleAddSegmentToBlock = (blockIndex, bold = false) => {
    const updated = [...blocks];
    const segs = [
      ...updated[blockIndex].segments,
      { text: bold ? 'término destacado' : ' nuevo texto...', bold },
    ];
    updated[blockIndex] = { ...updated[blockIndex], segments: segs };
    updateBlocksAndEmit(updated);
  };

  const handleDeleteSegment = (blockIndex, segIndex) => {
    const updated = [...blocks];
    const segs = updated[blockIndex].segments.filter((_, i) => i !== segIndex);
    updated[blockIndex] = { ...updated[blockIndex], segments: segs };
    updateBlocksAndEmit(updated);
  };

  // Items de lista
  const handleListItemChange = (blockIndex, itemIndex, text) => {
    const updated = [...blocks];
    const items = [...updated[blockIndex].items];
    items[itemIndex] = text;
    updated[blockIndex] = { ...updated[blockIndex], items };
    updateBlocksAndEmit(updated);
  };

  const handleAddListItem = (blockIndex) => {
    const updated = [...blocks];
    const items = [...updated[blockIndex].items, '✨ **Nuevo hito o característica:** detalle...'];
    updated[blockIndex] = { ...updated[blockIndex], items };
    updateBlocksAndEmit(updated);
  };

  const handleDeleteListItem = (blockIndex, itemIndex) => {
    const updated = [...blocks];
    const items = updated[blockIndex].items.filter((_, i) => i !== itemIndex);
    updated[blockIndex] = { ...updated[blockIndex], items };
    updateBlocksAndEmit(updated);
  };

  // Emojis rápidos
  const quickEmojis = ['🎮', '🕹️', '💻', '🎨', '🛠️', '📱', '🎬', '🖱️', '🔍', '🧩', '✨'];

  return (
    <div className="flex flex-col gap-3 font-mono text-xs">
      {/* Selector de modo y herramientas */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-zinc-900 border border-zinc-700/80 rounded-t">
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-black/70 border border-zinc-800 rounded p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab('blocks')}
              className={`px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors ${
                activeTab === 'blocks'
                  ? 'bg-(--sketch-primary)/20 text-(--sketch-primary) font-bold border border-(--sketch-primary)/50 shadow-[0_0_8px_rgba(0,240,255,0.2)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <FaPuzzlePiece size={11} />
              <span>Constructor por Pedazos</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('text')}
              className={`px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors ${
                activeTab === 'text'
                  ? 'bg-(--sketch-primary)/20 text-(--sketch-primary) font-bold border border-(--sketch-primary)/50'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <FaPen size={10} />
              <span>Texto Libre</span>
            </button>
          </div>

          <span className="text-[11px] text-zinc-500 hidden sm:inline">
            {activeTab === 'blocks'
              ? 'Edita por bloques visuales como en el Sobre mí'
              : 'Edita el código Markdown directo'}
          </span>
        </div>

        {/* Botón de toggle rápido para Vista Previa */}
        <button
          type="button"
          onClick={() => setActiveTab(activeTab === 'preview' ? 'blocks' : 'preview')}
          className={`px-3 py-1.5 rounded border text-xs flex items-center gap-1.5 transition-colors ${
            activeTab === 'preview'
              ? 'border-(--sketch-secondary) bg-(--sketch-secondary)/20 text-(--sketch-secondary) font-bold'
              : 'border-zinc-700 bg-black/40 text-zinc-300 hover:text-white'
          }`}
        >
          <FaEye size={11} />
          <span>{activeTab === 'preview' ? 'Volver a Edición' : 'Vista Previa'}</span>
        </button>
      </div>

      {/* ========================================================= */}
      {/* VISTA 1: CONSTRUCTOR VISUAL POR PEDAZOS (RECOMENDADO)     */}
      {/* ========================================================= */}
      {activeTab === 'blocks' && (
        <div className="flex flex-col gap-4">
          {/* Lista de bloques organizables */}
          <div className="flex flex-col gap-3 max-h-[500px] overflow-y-auto pr-1">
            {blocks.map((block, bIdx) => (
              <div
                key={block.id || bIdx}
                className="p-3 bg-zinc-950/90 border border-zinc-800 rounded flex flex-col gap-2.5 hover:border-zinc-700 transition-colors"
              >
                {/* Header del bloque: Tipo, mover y eliminar */}
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
                      {block.type === 'heading'
                        ? block.level === 'h4'
                          ? '🏷️ Encabezado Sección (Cian)'
                          : '🏷️ Subtítulo (Magenta)'
                        : block.type === 'paragraph'
                        ? '📄 Párrafo Enriquecido'
                        : '📋 Lista de Puntos'}
                    </span>
                    <span className="text-[10px] text-zinc-600">Pedazo #{bIdx + 1}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {/* Reordenar */}
                    <button
                      type="button"
                      onClick={() => handleMoveBlock(bIdx, -1)}
                      disabled={bIdx === 0}
                      className="p-1 text-zinc-400 hover:text-white disabled:opacity-30"
                      title="Subir pedazo"
                    >
                      <FaArrowUp size={10} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveBlock(bIdx, 1)}
                      disabled={bIdx === blocks.length - 1}
                      className="p-1 text-zinc-400 hover:text-white disabled:opacity-30"
                      title="Bajar pedazo"
                    >
                      <FaArrowDown size={10} />
                    </button>

                    {/* Eliminar bloque */}
                    <button
                      type="button"
                      onClick={() => handleDeleteBlock(bIdx)}
                      className="p-1 text-red-400 hover:text-red-300 rounded ml-1"
                      title="Eliminar pedazo"
                    >
                      <FaTrash size={10} />
                    </button>
                  </div>
                </div>

                {/* CONTENIDO DEL BLOQUE SEGÚN SU TIPO */}

                {/* TIPO 1: ENCABEZADO */}
                {block.type === 'heading' && (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={block.text}
                      onChange={(e) => handleHeadingTextChange(bIdx, e.target.value)}
                      placeholder="Título de la sección (ej: Jugabilidad, Mi participación)..."
                      className={`flex-1 bg-black/70 border border-zinc-700 rounded px-3 py-1.5 text-xs font-bold focus:outline-none ${
                        block.level === 'h4'
                          ? 'text-cyan-400 focus:border-cyan-400'
                          : 'text-fuchsia-400 focus:border-fuchsia-400'
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => handleHeadingLevelToggle(bIdx)}
                      className="px-2.5 py-1.5 rounded border border-zinc-700 bg-zinc-900 text-[11px] text-zinc-300 hover:text-white whitespace-nowrap"
                      title="Cambiar entre Encabezado Cian (H4) o Subtítulo Magenta (H3)"
                    >
                      {block.level === 'h4' ? 'Estilo: Cian (H4)' : 'Estilo: Magenta (H3)'}
                    </button>
                  </div>
                )}

                {/* TIPO 2: PÁRRAFO CON SEGMENTOS ENRIQUECIDOS (COMO EN ABOUT) */}
                {block.type === 'paragraph' && (
                  <div className="flex flex-col gap-2">
                    {/* Visualización previa del párrafo en vivo */}
                    <div className="p-2.5 bg-black/60 rounded border border-zinc-800 text-xs leading-relaxed text-zinc-200">
                      {(block.segments || []).map((seg, sIdx) =>
                        seg.bold ? (
                          <strong
                            key={sIdx}
                            className="font-bold text-(--sketch-primary)"
                            style={{ textShadow: '0 0 8px rgba(0,240,255,0.4)' }}
                          >
                            {seg.text}
                          </strong>
                        ) : (
                          <span key={sIdx}>{seg.text}</span>
                        ),
                      )}
                    </div>

                    {/* Editor de segmentos del párrafo */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(block.segments || []).map((seg, sIdx) => (
                        <div
                          key={sIdx}
                          className={`flex items-center gap-1 px-2 py-1 rounded border text-[11px] ${
                            seg.bold
                              ? 'border-cyan-500/80 bg-cyan-950/30 text-cyan-300'
                              : 'border-zinc-700 bg-black/50 text-zinc-300'
                          }`}
                        >
                          <input
                            type="text"
                            value={seg.text}
                            onChange={(e) => handleSegmentTextChange(bIdx, sIdx, e.target.value)}
                            className="bg-transparent border-none text-[11px] focus:outline-none min-w-[70px] max-w-[200px]"
                            placeholder="Texto..."
                          />

                          <button
                            type="button"
                            onClick={() => handleSegmentBoldToggle(bIdx, sIdx)}
                            className={`p-1 rounded text-[10px] ${
                              seg.bold
                                ? 'bg-cyan-500 text-black font-bold'
                                : 'bg-zinc-800 text-zinc-400 hover:text-white'
                            }`}
                            title={seg.bold ? 'Texto destacado (Cian)' : 'Texto normal'}
                          >
                            <FaBold size={9} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteSegment(bIdx, sIdx)}
                            className="text-zinc-500 hover:text-red-400 p-0.5"
                            title="Eliminar pedazo de texto"
                          >
                            ×
                          </button>
                        </div>
                      ))}

                      {/* Botones para agregar fragmento normal o destacado */}
                      <button
                        type="button"
                        onClick={() => handleAddSegmentToBlock(bIdx, false)}
                        className="px-2 py-1 rounded border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white text-[11px] flex items-center gap-1"
                      >
                        <FaPlus size={8} /> + Normal
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAddSegmentToBlock(bIdx, true)}
                        className="px-2 py-1 rounded border border-cyan-800/80 bg-cyan-950/20 text-cyan-300 hover:bg-cyan-950/40 text-[11px] flex items-center gap-1 font-bold"
                      >
                        <FaBold size={9} /> + Destacado (Cian)
                      </button>
                    </div>
                  </div>
                )}

                {/* TIPO 3: LISTA DE PUNTOS / CARACTERÍSTICAS */}
                {block.type === 'list' && (
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-1.5">
                      {(block.items || []).map((item, itIdx) => (
                        <div key={itIdx} className="flex items-center gap-1.5">
                          <span className="text-cyan-400 select-none">•</span>
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => handleListItemChange(bIdx, itIdx, e.target.value)}
                            placeholder="ej: 🎮 **Mecánicas:** Movimiento y combate..."
                            className="flex-1 bg-black/70 border border-zinc-700 rounded px-2.5 py-1 text-xs text-zinc-200 focus:outline-none focus:border-cyan-400"
                          />

                          <button
                            type="button"
                            onClick={() => handleDeleteListItem(bIdx, itIdx)}
                            className="p-1 text-zinc-500 hover:text-red-400"
                            title="Eliminar punto"
                          >
                            <FaTrash size={10} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      {/* Emojis rápidos para viñetas */}
                      <div className="flex items-center gap-1 text-[11px] text-zinc-500">
                        <FaSmile size={10} />
                        <span>Emojis rápidos:</span>
                        {quickEmojis.map((em) => (
                          <button
                            key={em}
                            type="button"
                            onClick={() => {
                              const updated = [...blocks];
                              const items = [...updated[bIdx].items, `${em} **Característica:** Detalle...`];
                              updated[bIdx] = { ...updated[bIdx], items };
                              updateBlocksAndEmit(updated);
                            }}
                            className="hover:scale-125 transition-transform"
                            title={`Añadir viñeta con ${em}`}
                          >
                            {em}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddListItem(bIdx)}
                        className="px-2.5 py-1 rounded border border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-white text-[11px] flex items-center gap-1"
                      >
                        <FaPlus size={9} /> Añadir viñeta
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Botones de acción inferior para agregar nuevos bloques */}
          <div className="p-3 bg-zinc-950 border border-dashed border-zinc-800 rounded flex flex-wrap items-center justify-between gap-2">
            <span className="text-zinc-400 text-xs font-bold flex items-center gap-1.5">
              <FaPlus size={10} className="text-cyan-400" /> Añadir nuevo pedazo:
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAddParagraphBlock}
                className="px-3 py-1.5 rounded border border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-500 text-xs flex items-center gap-1.5 transition-colors"
              >
                <span>+ Párrafo Enriquecido</span>
              </button>

              <button
                type="button"
                onClick={() => handleAddHeadingBlock('h4')}
                className="px-3 py-1.5 rounded border border-cyan-800/80 bg-cyan-950/20 text-cyan-300 hover:bg-cyan-950/40 text-xs flex items-center gap-1.5 font-bold transition-colors"
              >
                <span>+ Encabezado Sección (Cian)</span>
              </button>

              <button
                type="button"
                onClick={() => handleAddHeadingBlock('h3')}
                className="px-3 py-1.5 rounded border border-fuchsia-800/80 bg-fuchsia-950/20 text-fuchsia-300 hover:bg-fuchsia-950/40 text-xs flex items-center gap-1.5 font-bold transition-colors"
              >
                <span>+ Subtítulo (Magenta)</span>
              </button>

              <button
                type="button"
                onClick={handleAddListBlock}
                className="px-3 py-1.5 rounded border border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-500 text-xs flex items-center gap-1.5 transition-colors"
              >
                <FaListUl size={10} />
                <span>+ Lista de Puntos</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* VISTA 2: EDITOR DE TEXTO LIBRE (MARKDOWN DIRECTO)        */}
      {/* ========================================================= */}
      {activeTab === 'text' && (
        <div className="flex flex-col gap-2">
          {/* Barra rápida de markdown */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-black/60 border border-zinc-800 rounded">
            <span className="text-[10px] text-zinc-500 mr-1">Insertar:</span>
            <button
              type="button"
              onClick={() => {
                onChange(value + '\n\n**Texto en negrita cian**');
              }}
              className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-cyan-300 text-[11px] font-bold"
            >
              **Negrita Cian**
            </button>
            <button
              type="button"
              onClick={() => {
                onChange(value + '\n\n### Subtítulo Magenta');
              }}
              className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-fuchsia-300 text-[11px] font-bold"
            >
              ### Subtítulo Magenta
            </button>
            <button
              type="button"
              onClick={() => {
                onChange(value + '\n\n#### Encabezado de Sección');
              }}
              className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-cyan-400 text-[11px]"
            >
              #### Encabezado H4
            </button>
            <button
              type="button"
              onClick={() => {
                onChange(value + '\n\n- 🎮 **Mecánica:** Descripción...');
              }}
              className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300 text-[11px]"
            >
              - Viñeta
            </button>
          </div>

          <textarea
            rows={12}
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              setBlocks(parseMarkdownToBlocks(e.target.value));
            }}
            placeholder="Escribe directamente en Markdown..."
            className="w-full bg-black/90 border border-zinc-700/80 rounded p-3.5 text-xs text-zinc-200 font-mono leading-relaxed focus:outline-none focus:border-cyan-400 resize-y"
          />
        </div>
      )}

      {/* ========================================================= */}
      {/* VISTA 3: VISTA PREVIA COMPLETA CON ESTILOS SERBEW        */}
      {/* ========================================================= */}
      {activeTab === 'preview' && (
        <div className="p-5 bg-[#0a0a0d] border border-zinc-800 rounded max-h-[480px] overflow-y-auto">
          <span className="text-[10px] uppercase font-mono text-zinc-500 block mb-3 border-b border-zinc-800 pb-1.5">
            Vista previa exacta de la página de detalle (ProjectDetailPage):
          </span>

          <div className="project-description font-mono text-xs leading-relaxed text-zinc-300 space-y-3">
            {value ? (
              <ReactMarkdown
                components={{
                  p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
                  strong: ({ children }) => (
                    <strong
                      className="font-bold text-(--sketch-primary)"
                      style={{ textShadow: '0 0 8px rgba(0,240,255,0.4)' }}
                    >
                      {children}
                    </strong>
                  ),
                  em: ({ children }) => <em className="italic text-zinc-300">{children}</em>,
                  ul: ({ children }) => (
                    <ul className="list-disc list-inside space-y-1.5 pl-1 my-2 text-zinc-300">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal list-inside space-y-1.5 pl-1 my-2 text-zinc-300">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                  h3: ({ children }) => (
                    <h3 className="font-sketch text-lg text-(--sketch-secondary) mt-4 mb-1.5 font-bold">
                      {children}
                    </h3>
                  ),
                  h4: ({ children }) => (
                    <h4 className="font-bold text-(--sketch-primary) text-xs mt-4 mb-1.5 uppercase tracking-wider">
                      {children}
                    </h4>
                  ),
                }}
              >
                {value}
              </ReactMarkdown>
            ) : (
              <span className="text-zinc-600 italic">No hay contenido escrito todavía.</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
