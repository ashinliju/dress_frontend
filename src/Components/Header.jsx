import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { label: "Home", path: "/" },
  { label: "Collection", path: "/collections" },
  { label: "About", path: "/about" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `rounded-lg px-4 py-2 font-medium transition ${
      isActive
        ? "bg-[#f2eaf3] text-[#442344]"
        : "text-[#625b63] hover:bg-[#f2eaf3] hover:text-[#442344]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8ddeb] bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <span className="font-serif text-3xl font-bold tracking-tight text-[#442344]">
            Boutique
          </span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#806187]">
            Fashion Studio
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={navClass}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg bg-[#f2eaf3] px-4 py-2 font-semibold text-[#442344] md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="flex flex-col gap-2 border-t border-[#e8ddeb] px-6 py-4 md:hidden">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}