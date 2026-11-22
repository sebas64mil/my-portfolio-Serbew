import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  loadContentState,
  saveContentState,
  resetContentState,
  hasUnsavedChanges,
} from './utils/storage';
import LandingEditor from './modules/LandingEditor';
import ProjectsEditor from './modules/ProjectsEditor';
import RoadmapEditor from './modules/RoadmapEditor';
import NavigationEditor from './modules/NavigationEditor';
import SocialLinksEditor from './modules/SocialLinksEditor';
import TechnologiesEditor from './modules/TechnologiesEditor';
import SkillsEditor from './modules/SkillsEditor';
import FooterEditor from './modules/FooterEditor';
import ExportView from './modules/ExportView';
import {
  FaHome,
  FaFolderOpen,
  FaRoute,
  FaCompass,
  FaShareAlt,
  FaTools,
  FaProjectDiagram,
  FaFileContract,
  FaFileExport,
  FaUndo,
  FaCheckCircle,
  FaExclamationTriangle,
  FaArrowLeft,
} from 'react-icons/fa';

export default function ContentEditor() {
  const [content, setContent] = useState(loadContentState);
  const [activeTab, setActiveTab] = useState('landing');

  // Valor derivado directamente del estado
  const isModified = hasUnsavedChanges(content);

  // Al cambiar content, guardamos automáticamente en localStorage
  useEffect(() => {
    saveContentState(content);
  }, [content]);

  const handleReset = () => {
    if (
      window.confirm(
        '¿Estás seguro de que deseas restablecer todos los datos a sus valores iniciales? Se perderán las modificaciones locales no exportadas.',
      )
    ) {
      const reset = resetContentState();
      setContent(reset);
    }
  };

  const navItems = [
    { id: 'landing', label: 'Landing Page', icon: FaHome },
    { id: 'projects', label: 'Proyectos', icon: FaFolderOpen },
    { id: 'roadmaps', label: 'Roadmaps', icon: FaRoute },
    { id: 'navigation', label: 'Navegación', icon: FaCompass },
    { id: 'socialLinks', label: 'Redes Sociales', icon: FaShareAlt },
    { id: 'technologies', label: 'Tecnologías', icon: FaTools },
    { id: 'skills', label: 'Skill Tree', icon: FaProjectDiagram },
    { id: 'footer', label: 'Footer', icon: FaFileContract },
    { id: 'export', label: 'Exportación', icon: FaFileExport, highlight: true },
  ];

  return (
    <div
      className="min-h-screen w-full flex flex-col bg-[#08080a] text-zinc-100"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 50% 0%, rgba(0, 240, 255, 0.05) 0%, transparent 60%)',
      }}
    >
      {/* Barra superior de control */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#0a0a0cf5] backdrop-blur-md px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-(--sketch-primary) transition-colors"
          >
            <FaArrowLeft size={11} /> Volver al sitio
          </Link>
          <div className="h-4 w-px bg-zinc-800" />
          <h1 className="font-sketch text-lg text-(--sketch-primary) tracking-wider flex items-center gap-2">
            <span>SERBEW</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-(--sketch-primary)/50 bg-(--sketch-primary)/10 text-cyan-300">
              CONTENT EDITOR [LOCAL]
            </span>
          </h1>
        </div>

        {/* Indicadores de persistencia y botón de reseteo */}
        <div className="flex items-center gap-4 font-mono text-xs">
          <span className="text-[11px] text-emerald-400 flex items-center gap-1">
            <FaCheckCircle size={10} /> Autoguardado local
          </span>

          {isModified ? (
            <span className="text-[11px] text-amber-400 bg-amber-950/40 border border-amber-800/60 px-2 py-0.5 rounded flex items-center gap-1">
              <FaExclamationTriangle size={10} /> Cambios pendientes de exportar
            </span>
          ) : (
            <span className="text-[11px] text-zinc-500">Sin cambios respecto al original</span>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="px-2.5 py-1 text-zinc-400 hover:text-red-400 border border-zinc-800 hover:border-red-900 rounded flex items-center gap-1.5 transition-colors"
            title="Restaurar a los datos iniciales de los archivos fuente"
          >
            <FaUndo size={10} /> Restaurar
          </button>
        </div>
      </header>

      {/* Contenido principal con sidebar de pestañas */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col md:flex-row gap-6">
        {/* Sidebar de módulos */}
        <aside className="w-full md:w-56 shrink-0 flex flex-row md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded font-mono text-xs transition-all text-left whitespace-nowrap ${
                  isActive
                    ? 'bg-(--sketch-primary)/15 text-(--sketch-primary) border border-(--sketch-primary)/50 shadow-[0_0_12px_rgba(0,240,255,0.1)]'
                    : item.highlight
                    ? 'text-fuchsia-400 hover:bg-fuchsia-950/20 border border-transparent'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent'
                }`}
              >
                <Icon size={13} className={isActive ? 'text-(--sketch-primary)' : 'text-zinc-500'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Panel de edición activo */}
        <main className="flex-1 p-5 md:p-7 bg-[#0b0b0e] border border-zinc-800/90 rounded-md shadow-xl overflow-hidden">
          {activeTab === 'landing' && (
            <LandingEditor
              data={content.landing}
              onChange={(updatedLanding) =>
                setContent((prev) => ({ ...prev, landing: updatedLanding }))
              }
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsEditor
              data={content.projects}
              onChange={(updatedProjects) =>
                setContent((prev) => ({ ...prev, projects: updatedProjects }))
              }
            />
          )}

          {activeTab === 'roadmaps' && (
            <RoadmapEditor
              data={content.roadmaps}
              onChange={(updatedRoadmaps) =>
                setContent((prev) => ({ ...prev, roadmaps: updatedRoadmaps }))
              }
            />
          )}

          {activeTab === 'navigation' && (
            <NavigationEditor
              data={content.navigation}
              onChange={(updatedNav) =>
                setContent((prev) => ({ ...prev, navigation: updatedNav }))
              }
            />
          )}

          {activeTab === 'socialLinks' && (
            <SocialLinksEditor
              data={content.socialLinks}
              onChange={(updatedSocial) =>
                setContent((prev) => ({ ...prev, socialLinks: updatedSocial }))
              }
            />
          )}

          {activeTab === 'technologies' && (
            <TechnologiesEditor
              data={content.technologies}
              onChange={(updatedTech) =>
                setContent((prev) => ({ ...prev, technologies: updatedTech }))
              }
            />
          )}

          {activeTab === 'skills' && (
            <SkillsEditor
              data={content.skills}
              technologies={content.technologies}
              onChange={(updatedSkills) =>
                setContent((prev) => ({ ...prev, skills: updatedSkills }))
              }
            />
          )}

          {activeTab === 'footer' && (
            <FooterEditor
              data={content.footer}
              onChange={(updatedFooter) =>
                setContent((prev) => ({ ...prev, footer: updatedFooter }))
              }
            />
          )}

          {activeTab === 'export' && <ExportView state={content} />}
        </main>
      </div>
    </div>
  );
}
