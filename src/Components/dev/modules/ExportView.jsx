import React, { useState } from 'react';
import { downloadJSON, generateJSCode, copyToClipboard } from '../utils/storage';
import { FaDownload, FaCopy, FaCheck } from 'react-icons/fa';

export default function ExportView({ state }) {
  const [selectedModule, setSelectedModule] = useState('landing');
  const [exportFormat, setExportFormat] = useState('json'); // 'json' | 'js'
  const [copied, setCopied] = useState(false);

  const modules = [
    { id: 'landing', label: 'Landing Page', filename: 'landing.json', data: state.landing },
    { id: 'projects', label: 'Proyectos', filename: 'projectsData.json', data: state.projects },
    { id: 'roadmaps', label: 'Roadmap', filename: 'roadmapData.json', data: state.roadmaps },
    { id: 'navigation', label: 'Navegación', filename: 'navigation.json', data: state.navigation },
    { id: 'socialLinks', label: 'Redes Sociales', filename: 'socialLinks.json', data: state.socialLinks },
    { id: 'technologies', label: 'Tecnologías', filename: 'technologies.json', data: state.technologies },
    { id: 'skills', label: 'Skills & Árbol', filename: 'skills.json', data: state.skills },
    { id: 'footer', label: 'Footer', filename: 'footer.json', data: state.footer },
  ];

  const currentMod = modules.find((m) => m.id === selectedModule) || modules[0];

  const currentOutput =
    exportFormat === 'json'
      ? JSON.stringify(currentMod.data, null, 2)
      : generateJSCode(currentMod.id, currentMod.data);

  const handleCopy = async () => {
    await copyToClipboard(currentOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCurrent = () => {
    downloadJSON(currentMod.filename, currentMod.data);
  };

  const handleDownloadAll = () => {
    modules.forEach((mod) => {
      downloadJSON(mod.filename, mod.data);
    });
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl font-mono text-xs">
      <div>
        <h3 className="text-sm font-bold text-zinc-200">
          Exportación Integral de Contenido
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Exporta tus modificaciones a formato JSON o código JavaScript listo para incorporar a los archivos de <code className="text-cyan-400">src/data/</code> del proyecto.
        </p>
      </div>

      {/* Descarga rápida individual */}
      <div className="p-4 bg-zinc-950/80 border border-zinc-800 rounded flex flex-col gap-3">
        <span className="font-bold text-zinc-300">Descargar archivos JSON individuales:</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {modules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => downloadJSON(mod.filename, mod.data)}
              className="p-2.5 bg-zinc-900 border border-zinc-700/80 hover:border-(--sketch-primary) rounded flex items-center justify-between text-zinc-200 transition-colors"
            >
              <span className="truncate mr-2">{mod.filename}</span>
              <FaDownload size={11} className="text-cyan-400 shrink-0" />
            </button>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={handleDownloadAll}
            className="sketch-btn py-1.5 px-4 text-xs bg-(--sketch-primary)/20 text-(--sketch-primary) border-(--sketch-primary) flex items-center gap-1.5"
          >
            <FaDownload size={11} /> Descargar todos los archivos JSON
          </button>
        </div>
      </div>

      {/* Visor de código y copia al portapapeles */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-2">
          {/* Selector de módulo */}
          <div className="flex flex-wrap gap-1.5">
            {modules.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedModule(m.id)}
                className={`px-2.5 py-1 rounded text-[11px] transition-colors ${
                  selectedModule === m.id
                    ? 'bg-(--sketch-primary)/20 text-(--sketch-primary) border border-(--sketch-primary)/60'
                    : 'text-zinc-400 hover:text-white border border-transparent'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Formato toggle y Copiar */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setExportFormat('json')}
                className={`px-2 py-0.5 rounded ${exportFormat === 'json' ? 'bg-cyan-950 text-cyan-300 font-bold' : 'text-zinc-400'}`}
              >
                JSON
              </button>
              <button
                type="button"
                onClick={() => setExportFormat('js')}
                className={`px-2 py-0.5 rounded ${exportFormat === 'js' ? 'bg-cyan-950 text-cyan-300 font-bold' : 'text-zinc-400'}`}
              >
                JS Module
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadCurrent}
              className="px-2.5 py-1.5 rounded border border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-(--sketch-primary) text-xs flex items-center gap-1.5 transition-colors"
              title={`Descargar ${currentMod.filename}`}
            >
              <FaDownload size={10} className="text-cyan-400" />
              <span>Descargar {currentMod.filename}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className={`px-3 py-1.5 rounded border text-xs flex items-center gap-1.5 transition-colors font-bold ${
                copied
                  ? 'border-emerald-500 bg-emerald-950/40 text-emerald-400'
                  : 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-500'
              }`}
            >
              {copied ? <FaCheck size={11} /> : <FaCopy size={11} />}
              <span>{copied ? '¡Copiado!' : 'Copiar'}</span>
            </button>
          </div>
        </div>

        {/* Visualizador de texto con scroll */}
        <div className="relative">
          <pre className="p-4 bg-black/90 border border-zinc-800 rounded text-[11px] text-zinc-300 overflow-x-auto max-h-[380px] font-mono leading-relaxed select-all">
            {currentOutput}
          </pre>
        </div>
      </div>
    </div>
  );
}
