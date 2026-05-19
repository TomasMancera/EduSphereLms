/**
 * Sidebar — Panel lateral de módulos de un curso.
 * En mobile se convierte en drawer con overlay.
 */
export function Sidebar({ course, modules, completedModules = [], activeModuleId, onSelect }) {
  const sidebarEl = document.createElement('aside');
  sidebarEl.id = 'course-sidebar';
  sidebarEl.setAttribute('aria-label', 'Módulos del curso');

  const modulesHtml = modules.map((mod) => {
    const isCompleted = completedModules.includes(mod.id);
    const isActive    = mod.id === activeModuleId;

    return `
      <li>
        <button
          type="button"
          data-module-id="${mod.id}"
          class="cursor-pointer w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors min-h-[44px] ${
            isActive
              ? 'bg-secondary-container/10 border-l-4 border-primary text-primary font-semibold'
              : 'hover:bg-surface-container text-on-surface-variant hover:text-on-surface border-l-4 border-transparent'
          }"
          aria-current="${isActive ? 'true' : 'false'}"
          aria-label="Módulo ${mod.id}: ${mod.title}${isCompleted ? ' (completado)' : ''}"
        >
          <span class="material-symbols-outlined flex-shrink-0 ${isCompleted ? 'text-on-tertiary-container' : isActive ? 'text-primary' : 'text-on-surface-variant'}"
            style="font-size:20px;font-variation-settings:'FILL' ${isCompleted ? '1' : '0'}">
            ${isCompleted ? 'check_circle' : 'radio_button_unchecked'}
          </span>
          <div class="flex-1 min-w-0">
            <p class="font-label-md truncate">${mod.title}</p>
            <p class="font-label-sm text-on-surface-variant">${mod.duration}</p>
          </div>
        </button>
      </li>
    `;
  }).join('');

  sidebarEl.innerHTML = `
    <!-- Mobile overlay -->
    <div id="sidebar-overlay" class="sidebar-overlay fixed inset-0 z-30 hidden lg:hidden" aria-hidden="true"></div>

    <!-- Sidebar panel -->
    <div id="sidebar-panel"
      class="fixed top-0 left-0 h-full w-[280px] bg-surface-container-lowest border-r border-outline-variant/40 z-40 flex flex-col shadow-modal transition-transform duration-300 -translate-x-full lg:translate-x-0 lg:static lg:shadow-none lg:z-auto"
      aria-label="Panel de módulos"
    >
      <!-- Header del sidebar -->
      <div class="p-4 border-b border-outline-variant/40 flex-shrink-0">
        <div class="flex items-center justify-between mb-2">
          <h2 class="font-label-md text-on-surface font-semibold line-clamp-2">${course.title}</h2>
          <button
            type="button"
            id="close-sidebar"
            aria-label="Cerrar panel de módulos"
            class="lg:hidden cursor-pointer text-on-surface-variant hover:text-on-surface p-1 rounded-lg hover:bg-surface-container transition-colors"
          >
            <span class="material-symbols-outlined" style="font-size:20px">close</span>
          </button>
        </div>
        <p class="font-label-sm text-on-surface-variant">${course.instructor}</p>
      </div>

      <!-- Lista de módulos -->
      <nav aria-label="Módulos del curso" class="flex-1 overflow-y-auto p-2">
        <ul class="space-y-1" role="list">
          ${modulesHtml}
        </ul>
      </nav>

      <!-- Footer -->
      <div class="p-4 border-t border-outline-variant/40 flex-shrink-0">
        <a href="#/catalog"
          class="cursor-pointer flex items-center gap-2 font-label-md text-on-surface-variant hover:text-secondary transition-colors">
          <span class="material-symbols-outlined" style="font-size:18px">arrow_back</span>
          Volver al catálogo
        </a>
      </div>
    </div>
  `;

  const panel   = sidebarEl.querySelector('#sidebar-panel');
  const overlay = sidebarEl.querySelector('#sidebar-overlay');

  const closeSidebar = () => {
    panel.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
    document.getElementById('open-sidebar')?.setAttribute('aria-expanded', 'false');
  };

  sidebarEl.querySelector('#close-sidebar').addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);

  // Módulo seleccionado
  sidebarEl.querySelectorAll('[data-module-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.moduleId);
      closeSidebar();
      onSelect?.(id);
    });
  });

  // Escape cierra el sidebar en mobile
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.classList.contains('-translate-x-full')) closeSidebar();
  });

  return sidebarEl;
}
