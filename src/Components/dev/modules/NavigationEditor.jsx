import React from 'react';
import { FaTrash, FaPlus, FaArrowUp, FaArrowDown } from 'react-icons/fa';

export default function NavigationEditor({ data, onChange }) {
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

  return (
    <div className="flex flex-col gap-8 max-w-3xl">
      {/* 1. Local Links */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-mono font-bold text-zinc-200">
              Enlaces Locales (Secciones de la Landing)
            </h3>
            <p className="text-xs text-zinc-400 font-mono">
              Navegan a los elementos con anclas (#hero, #about, #skills, etc.).
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddLocal}
            className="sketch-btn text-xs py-1.5 px-3 flex items-center gap-1.5"
          >
            <FaPlus size={10} /> Añadir Local
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {localLinks.map((link, i) => (
            <div
              key={link.id || i}
              className="flex items-center gap-2 p-2.5 bg-zinc-900/90 border border-zinc-800 rounded font-mono text-xs"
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

              <button
                type="button"
                onClick={() => handleDeleteLocal(i)}
                className="p-1.5 text-red-400 hover:text-red-300 rounded"
                title="Eliminar"
              >
                <FaTrash size={11} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Page Links */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-mono font-bold text-zinc-200">
              Enlaces a Otras Páginas (Rutas de la aplicación)
            </h3>
            <p className="text-xs text-zinc-400 font-mono">
              Enlaces que llevan a rutas como /projects, /contact, etc.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddPage}
            className="sketch-btn text-xs py-1.5 px-3 flex items-center gap-1.5"
          >
            <FaPlus size={10} /> Añadir Página
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {pageLinks.map((link, i) => (
            <div
              key={link.id || i}
              className="flex items-center gap-2 p-2.5 bg-zinc-900/90 border border-zinc-800 rounded font-mono text-xs"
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

              <button
                type="button"
                onClick={() => handleDeletePage(i)}
                className="p-1.5 text-red-400 hover:text-red-300 rounded"
                title="Eliminar"
              >
                <FaTrash size={11} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
