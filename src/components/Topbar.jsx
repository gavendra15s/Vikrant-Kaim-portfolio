import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { pages } from '../searchIndex.js';

const NAV = [
  { label: 'Home', href: '/', kids: null },
  {
    label: 'Research',
    href: '/research',
    kids: [
      ['Research Topics', '/research-topics'],
      ['Research Funding', '/research-funding'],
      ['Facilities', '/facilities'],
      ['Professional Services', '/professional-services'],
      ['Invited Talks', '/invited-talks'],
    ],
  },
  { label: 'Publication', href: '/publications', kids: null },
  {
    label: 'Teaching',
    href: '/teaching',
    kids: [
      ['Electromagnetic Theory', '/teaching-em-theory'],
      ['Antenna Theory', '/teaching-antenna-theory'],
      ['RF & Microwave Measurements', '/teaching-rf-measurements'],
      ['Bio-electromagnetics', '/teaching-bio-electromagnetics'],
    ],
  },
  {
    label: 'People',
    href: '/people',
    kids: [
      ['Group', '/group'],
      ['PI', '/pi'],
    ],
  },
  { label: 'Gallery', href: '/gallery', kids: null },
];

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState(null); // label of open dropdown
  const [query, setQuery] = useState('');
  const menuBtnRef = useRef(null);
  const dialogRef = useRef(null);
  const hoveredRef = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();

  const path = location.pathname;

  function expand(label) {
    setExpanded(label);
  }

  function toggleMenu(open) {
    setMenuOpen(open);
    setExpanded(null);
  }

  // Close mobile menu when a nav link is clicked (SPA navigation).
  function closeMenu() {
    setMenuOpen(false);
    setExpanded(null);
  }

  // Click outside the topbar closes the mobile menu (ported from script.js).
  useEffect(() => {
    function onDocClick(e) {
      if (!e.target.closest('.topbar')) setMenuOpen(false);
    }
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  // Escape closes dropdown / mobile menu, unless the search dialog is open.
  useEffect(() => {
    function onKey(e) {
      if (e.key !== 'Escape' || dialogRef.current?.open) return;
      if (expanded) {
        setExpanded(null);
      } else if (menuOpen) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [expanded, menuOpen]);

  function openSearch() {
    setMenuOpen(false);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      dialog.querySelector('input')?.select();
    }
  }

  const q = query.trim().toLowerCase();
  const results = q
    ? pages.filter(([url, title, text]) => (title + ' ' + text).toLowerCase().includes(q))
    : [];

  function goToResult(url) {
    dialogRef.current?.close();
    setQuery('');
    navigate(url);
  }

  function isActive(item) {
    if (path === item.href) return true;
    return item.kids ? item.kids.some(([, h]) => h === path) : false;
  }

  return (
    <>
      <header className="topbar">
        <button
          ref={menuBtnRef}
          id="menuBtn"
          aria-label="Menu"
          aria-controls="topnav"
          aria-expanded={menuOpen}
          onClick={() => toggleMenu(!menuOpen)}
        >&#9776;</button>
        <Link className="brand" to="/">
          <img src="/assets/care.png" alt="CARE, IIT Delhi" /><span>Wi-BioLink</span>
        </Link>
        <nav className={menuOpen ? 'topnav open' : 'topnav'} id="topnav">
          {NAV.map((item) => (
            <div
              key={item.label}
              className={item.kids ? 'navitem hasdrop' + (expanded === item.label ? ' expanded' : '') : 'navitem'}
              onPointerEnter={(e) => {
                if (!item.kids) return;
                if (e.pointerType === 'mouse' && !menuBtnRef.current?.offsetWidth) {
                  hoveredRef.current = true;
                  expand(item.label);
                }
              }}
              onPointerLeave={(e) => {
                if (!item.kids) return;
                if (e.pointerType === 'mouse' && !menuBtnRef.current?.offsetWidth && !e.currentTarget.matches(':has(:focus-visible)')) {
                  hoveredRef.current = false;
                  expand(null);
                }
              }}
            >
              <NavLink
                to={item.href}
                className={isActive(item) ? 'active' : undefined}
                onClick={closeMenu}
              >{item.label}</NavLink>
              {item.kids && (
                <>
                  <button
                    aria-label={`${item.label} submenu`}
                    aria-expanded={expanded === item.label}
                    onClick={() => {
                      const wasHovered = hoveredRef.current;
                      expand(wasHovered || expanded !== item.label ? item.label : null);
                      hoveredRef.current = false;
                    }}
                  ></button>
                  <div className="dropdown">
                    {item.kids.map(([t, h]) => (
                      <NavLink key={h} to={h} className={path === h ? 'active' : undefined} onClick={closeMenu}>{t}</NavLink>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </nav>
        <button id="searchBtn" aria-label="Search site" onClick={openSearch}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="10" cy="10" r="6" /><path d="M15 15L22 22" /></svg>
        </button>
      </header>

      <dialog ref={dialogRef} aria-label="Search site">
        <form
          method="dialog"
          onSubmit={(e) => {
            e.preventDefault();
            if (results.length) goToResult(results[0][0]);
          }}
        >
          <input
            type="search"
            placeholder="Search this site"
            aria-label="Search this site"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" aria-label="Close search" onClick={() => dialogRef.current?.close()}>&times;</button>
        </form>
        <div id="results" aria-live="polite">
          {q && results.map(([url, title]) => (
            <a key={url} href={url} onClick={(e) => { e.preventDefault(); goToResult(url); }}>{title}</a>
          ))}
          {q && !results.length ? 'No matching pages.' : null}
        </div>
      </dialog>
    </>
  );
}
