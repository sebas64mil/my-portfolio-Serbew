import React from 'react';

export default function FooterEditor({ data = {}, onChange }) {
  const handleChange = (field, value) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  return (
    <div className="flex flex-col gap-6 max-w-2xl font-mono text-xs">
      <div>
        <h3 className="text-sm font-bold text-zinc-200">
          Textos del Footer (Pie de Página)
        </h3>
        <p className="text-xs text-zinc-400">
          Edita el texto principal, el tagline y la nota de despedida al pie del sitio.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-zinc-400">Texto principal / Firma</label>
          <input
            type="text"
            value={data.text || ''}
            onChange={(e) => handleChange('text', e.target.value)}
            className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-zinc-200 focus:outline-none focus:border-(--sketch-primary)"
            placeholder="Serbew"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-zinc-400">Tagline del pie</label>
          <input
            type="text"
            value={data.tagline || ''}
            onChange={(e) => handleChange('tagline', e.target.value)}
            className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-fuchsia-400 focus:outline-none focus:border-(--sketch-secondary)"
            placeholder="De bocetos a proyectos."
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-zinc-400">Nota de cierre / Agradecimiento</label>
          <input
            type="text"
            value={data.closingNote || ''}
            onChange={(e) => handleChange('closingNote', e.target.value)}
            className="bg-black/70 border border-zinc-700 rounded px-3 py-2 text-zinc-300 focus:outline-none focus:border-(--sketch-primary)"
            placeholder="Gracias por visitar mi portafolio."
          />
        </div>
      </div>

      {/* Previsualización */}
      <div className="mt-4 p-6 rounded border border-dashed border-zinc-700 bg-black/60 flex flex-col gap-3">
        <span className="text-[10px] uppercase text-zinc-500">Vista previa Footer:</span>
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div>
            <span className="text-xs font-bold text-zinc-300 block uppercase tracking-widest">{data.text}</span>
            <span className="text-[10px] text-fuchsia-400 block uppercase tracking-widest mt-1">{data.tagline}</span>
          </div>
          <span className="text-[10px] text-zinc-500">[Redes Sociales]</span>
        </div>
        <p className="text-center text-[10px] text-zinc-500 uppercase tracking-widest pt-2">
          {data.closingNote}
        </p>
      </div>
    </div>
  );
}
