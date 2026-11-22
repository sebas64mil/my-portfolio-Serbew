import React from 'react';
import { siteData } from '../../data/siteData';
import { getIcon } from '../../data/registries/iconRegistry';

export default function Footer() {
  const footer = siteData.footer || {
    text: siteData.footerText,
    tagline: siteData.footerTagline,
    closingNote: 'Gracias por visitar mi portafolio.',
  };

  return (
    <footer
      className="w-full py-10 px-6"
      style={{
        borderTop: '1px dashed var(--sketch-border-solid)',
        background: 'rgba(10, 10, 12, 0.6)',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Créditos */}
        <div className="text-center md:text-left">
          <p
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--sketch-text-dim)' }}
          >
            {footer.text || siteData.footerText}
          </p>

          <p
            className="mt-2 font-mono text-[10px] uppercase tracking-widest"
            style={{ color: 'var(--sketch-accent)' }}
          >
            {footer.tagline || siteData.footerTagline}
          </p>
        </div>

        {/* Links Sociales */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {siteData.socialLinks.map((social) => {
            const Icon = getIcon(social.icon);
            return (
              <a
                key={social.id || social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-btn text-[10px] py-1.5 px-3 flex items-center"
                title={social.label}
              >
                {Icon && (
                  <span className="mr-2">
                    <Icon />
                  </span>
                )}
                {social.label}
              </a>
            );
          })}
        </div>
      </div>

      {/* Línea decorativa inferior */}
      <div className="sketch-line mt-8 max-w-6xl mx-auto" />

      <p
        className="text-center mt-4 font-mono text-[10px] uppercase tracking-widest"
        style={{ color: 'var(--sketch-text-dim)' }}
      >
        {footer.closingNote || 'Gracias por visitar mi portafolio.'}
      </p>
    </footer>
  );
}
