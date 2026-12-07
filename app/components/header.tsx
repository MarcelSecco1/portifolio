"use client";

import { useState } from "react";

const profileUrl = "https://www.linkedin.com/in/marcel-secco-658081266/";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <a className="brand" href="#inicio" aria-label="Marcel Secco, início">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none">
              <path d="M4 21V7h5l5 7 5-7h5v14" />
              <path d="M4 21h6m8 0h6" />
            </svg>
          </span>
          <span>Marcel Secco</span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#sobre">Sobre mim</a>
          <a href="#impacto">Impacto</a>
          <a href="#projetos">Projetos</a>
          <a href="#tecnologias">Tecnologias</a>
          <a href="#contato">Contato</a>
        </nav>

        <a className="header-link" href={profileUrl} target="_blank" rel="noreferrer">
          LinkedIn
          <span aria-hidden="true">↗</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar navegação" : "Abrir navegação"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Fechar" : "Menu"}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            {menuOpen ? <path d="m5 5 10 10M15 5 5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className="mobile-nav page-width"
        aria-label="Navegação móvel"
        aria-hidden={!menuOpen}
        data-open={menuOpen}
      >
        <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre mim</a>
        <a href="#impacto" onClick={() => setMenuOpen(false)}>Impacto</a>
        <a href="#projetos" onClick={() => setMenuOpen(false)}>Projetos</a>
        <a href="#tecnologias" onClick={() => setMenuOpen(false)}>Tecnologias</a>
        <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
      </nav>
    </header>
  );
}
