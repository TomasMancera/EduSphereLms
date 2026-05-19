/**
 * Navbar — Barra de navegación superior persistente.
 * Muestra el nombre del usuario y botón de logout.
 */
import { AuthService } from '../services/AuthService.js';

export function Navbar({ activePage = '' } = {}) {
  const user = AuthService.getCurrentUser();
  const initials = user
    ? user.name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()
    : '?';

  const navLinks = user?.role === 'teacher'
    ? [{ href: '#/teacher', label: 'Panel docente', key: 'teacher' }]
    : [
        { href: '#/catalog', label: 'Catálogo', key: 'catalog' },
      ];

  const linksHtml = navLinks.map(link => `
    <a href="${link.href}" class="font-label-md transition-colors ${
      activePage === link.key
        ? 'text-primary font-semibold border-b-2 border-primary pb-0.5'
        : 'text-on-surface-variant hover:text-secondary'
    }">${link.label}</a>
  `).join('');

  const nav = document.createElement('nav');
  nav.className = 'sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant/40 shadow-card';
  nav.setAttribute('aria-label', 'Navegación principal');
  nav.innerHTML = `
    <div class="max-w-container mx-auto px-margin-mobile md:px-margin-desktop h-16 flex items-center justify-between gap-4">
      <!-- Logo -->
      <a href="${user?.role === 'teacher' ? '#/teacher' : '#/catalog'}" class="flex items-center gap-2 flex-shrink-0" aria-label="EduSphere — ir al inicio">
        <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span class="material-symbols-outlined text-on-primary" style="font-size:18px;font-variation-settings:'FILL' 1">school</span>
        </div>
        <span class="font-headline-md text-primary hidden sm:block">EduSphere</span>
      </a>

      <!-- Links -->
      <div class="hidden md:flex items-center gap-6">
        ${linksHtml}
      </div>

      <!-- Usuario + logout -->
      <div class="flex items-center gap-3">
        <span class="font-label-md text-on-surface-variant hidden sm:block">${user?.name || ''}</span>
        <div class="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0" aria-hidden="true">
          <span class="font-label-sm text-on-secondary-container">${initials}</span>
        </div>
        <button
          id="btn-logout"
          type="button"
          aria-label="Cerrar sesión"
          class="cursor-pointer flex items-center gap-1 font-label-md text-on-surface-variant hover:text-error transition-colors"
        >
          <span class="material-symbols-outlined" style="font-size:20px">logout</span>
          <span class="hidden sm:inline">Salir</span>
        </button>
      </div>
    </div>
  `;

  nav.querySelector('#btn-logout').addEventListener('click', () => {
    AuthService.logout();
    window.location.hash = '/login';
  });

  return nav;
}
