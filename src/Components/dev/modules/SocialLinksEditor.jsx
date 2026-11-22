import React from 'react';
import { getIcon, iconRegistry } from '../../../data/registries/iconRegistry';
import { FaTrash, FaPlus, FaExternalLinkAlt } from 'react-icons/fa';

export default function SocialLinksEditor({ data = [], onChange }) {
  const iconKeys = Object.keys(iconRegistry);

  const handleChange = (index, field, value) => {
    const list = [...data];
    list[index] = { ...list[index], [field]: value };
    onChange(list);
  };

  const handleAdd = () => {
    const id = `social-${Date.now()}`;
    const list = [
      ...data,
      {
        id,
        label: 'Nueva Red',
        platform: 'Web',
        url: 'https://...',
        icon: 'github',
      },
    ];
    onChange(list);
  };

  const handleDelete = (index) => {
    const list = data.filter((_, i) => i !== index);
    onChange(list);
  };

  return (
    <div className="flex flex-col gap-5 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-mono font-bold text-zinc-200">
            Enlaces Sociales y Profesionales
          </h3>
          <p className="text-xs text-zinc-400 font-mono">
            Se muestran en el Hero, en la página de Contacto y en el Footer.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="sketch-btn text-xs py-1.5 px-3 flex items-center gap-1.5"
        >
          <FaPlus size={10} /> Añadir Enlace
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {data.map((item, i) => {
          const IconComp = getIcon(item.icon);

          return (
            <div
              key={item.id || i}
              className="p-3 bg-zinc-900/90 border border-zinc-800 rounded font-mono text-xs flex flex-col md:flex-row items-center gap-3"
            >
              {/* Preview de icono */}
              <div
                className="w-10 h-10 rounded border border-zinc-700 bg-black/60 flex items-center justify-center text-lg shrink-0"
                style={{ color: 'var(--sketch-primary)' }}
              >
                {IconComp ? <IconComp /> : <span className="text-xs font-mono">?</span>}
              </div>

              {/* Etiqueta y plataforma */}
              <div className="flex flex-col gap-1 w-32">
                <label className="text-[10px] text-zinc-500">Etiqueta</label>
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => handleChange(i, 'label', e.target.value)}
                  className="bg-black/70 border border-zinc-700 rounded px-2 py-1 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
                />
              </div>

              {/* Selector de Icono */}
              <div className="flex flex-col gap-1 w-36">
                <label className="text-[10px] text-zinc-500">Icono registrado</label>
                <select
                  value={item.icon || ''}
                  onChange={(e) => handleChange(i, 'icon', e.target.value)}
                  className="bg-black/70 border border-zinc-700 rounded px-2 py-1 text-zinc-200 focus:outline-none focus:border-(--sketch-primary) cursor-pointer"
                >
                  {iconKeys.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>

              {/* URL */}
              <div className="flex-1 flex flex-col gap-1 w-full">
                <label className="text-[10px] text-zinc-500 flex items-center justify-between">
                  <span>URL / Enlace</span>
                  {typeof item.url === 'string' && item.url.startsWith('http') && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:underline flex items-center gap-1"
                    >
                      Probar <FaExternalLinkAlt size={8} />
                    </a>
                  )}
                </label>
                <input
                  type="text"
                  value={typeof item.url === 'string' ? item.url : '[Documento PDF Local / Binario]'}
                  disabled={typeof item.url !== 'string'}
                  onChange={(e) => handleChange(i, 'url', e.target.value)}
                  className="bg-black/70 border border-zinc-700 rounded px-2 py-1 text-zinc-300 focus:outline-none focus:border-(--sketch-primary) disabled:opacity-50"
                  placeholder="https://..."
                />
              </div>

              {/* Eliminar */}
              <button
                type="button"
                onClick={() => handleDelete(i)}
                className="p-2 text-red-400 hover:text-red-300 rounded md:mt-4 self-end md:self-center"
                title="Eliminar"
              >
                <FaTrash size={12} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
