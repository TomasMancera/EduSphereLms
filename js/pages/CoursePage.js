/**
 * CoursePage — Vista de módulos de un curso con seguimiento de progreso.
 * HU02, HU03, HU04, HU05.
 */
import { Navbar }          from '../components/Navbar.js';
import { Sidebar }         from '../components/Sidebar.js';
import { ProgressBar }     from '../components/ProgressBar.js';
import { HelpTip }         from '../components/HelpTip.js';
import { Toast }           from '../components/Toast.js';
import { CourseService }   from '../services/CourseService.js';
import { AuthService }     from '../services/AuthService.js';
import { ProgressService } from '../services/ProgressService.js';

export function CoursePage({ id }) {
  const course = CourseService.getById(id);
  if (!course) {
    const err = document.createElement('div');
    err.className = 'min-h-screen flex items-center justify-center';
    err.innerHTML = `<p class="font-body-lg text-error">Curso no encontrado. <a href="#/catalog" class="text-secondary underline">Volver al catálogo</a></p>`;
    return err;
  }

  const user    = AuthService.getCurrentUser();
  const modules = CourseService.getModules(id);

  ProgressService.initProgress(user.id, course.id);

  let activeModuleId = modules[0]?.id ?? null;
  let currentMain    = null;

  // Obtener el primer módulo no completado como activo por defecto
  const progress = ProgressService.getProgress(user.id, course.id);
  if (progress?.completedModules?.length > 0 && progress.completedModules.length < modules.length) {
    const firstIncomplete = modules.find(m => !progress.completedModules.includes(m.id));
    if (firstIncomplete) activeModuleId = firstIncomplete.id;
  }

  const page = document.createElement('div');
  page.className = 'min-h-screen bg-surface flex flex-col';

  // ── Navbar ────────────────────────────────────────────────
  page.appendChild(Navbar({ activePage: 'catalog' }));

  // ── Layout principal ──────────────────────────────────────
  const layout = document.createElement('div');
  layout.className = 'flex flex-1 relative';
  page.appendChild(layout);

  // ── Sidebar ───────────────────────────────────────────────
  const renderSidebar = () => {
    const prog = ProgressService.getProgress(user.id, course.id);
    const completed = prog?.completedModules || [];

    const sidebar = Sidebar({
      course,
      modules,
      completedModules: completed,
      activeModuleId,
      onSelect: (moduleId) => {
        activeModuleId = moduleId;
        renderContent();
      },
    });

    const existing = layout.querySelector('#course-sidebar');
    if (existing) layout.removeChild(existing);
    layout.insertBefore(sidebar, layout.firstChild);
  };

  // ── Contenido del módulo activo ───────────────────────────
  const renderContent = () => {
    renderSidebar();

    const activeModule = modules.find(m => m.id === activeModuleId);
    const prog         = ProgressService.getProgress(user.id, course.id);
    const isCompleted  = ProgressService.isModuleComplete(user.id, course.id, activeModuleId);
    const percentage   = ProgressService.getPercentage(user.id, course.id);

    if (currentMain) layout.removeChild(currentMain);

    const main = document.createElement('main');
    main.id = 'main-content';
    main.className = 'flex-1 lg:ml-[280px] p-margin-mobile md:p-margin-desktop flex flex-col gap-6 max-w-4xl';

    // ── Mobile: botón abrir sidebar ───────────────────────────
    const mobileHeader = document.createElement('div');
    mobileHeader.className = 'flex items-center gap-3 lg:hidden';
    mobileHeader.innerHTML = `
      <button
        type="button"
        id="open-sidebar"
        aria-label="Ver módulos del curso"
        aria-expanded="false"
        class="cursor-pointer flex items-center gap-2 font-label-md text-on-surface-variant hover:text-secondary transition-colors min-h-[44px]"
      >
        <span class="material-symbols-outlined" style="font-size:22px">menu_book</span>
        Módulos
      </button>
      <span class="text-outline-variant">|</span>
      <span class="font-label-md text-on-surface-variant">${course.title}</span>
    `;
    main.appendChild(mobileHeader);

    // ── HelpTip (primera visita) ───────────────────────────────
    if (!prog || prog.completedModules.length === 0) {
      main.appendChild(HelpTip('Completa cada módulo en orden marcándolo como completado. Tu avance se guarda automáticamente.'));
    }

    // ── Barra de progreso ──────────────────────────────────────
    const progressSection = document.createElement('div');
    progressSection.className = 'bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/30 shadow-card';
    progressSection.appendChild(ProgressBar(percentage, `Avance en "${course.title}"`));
    main.appendChild(progressSection);

    // ── Banner de evaluación (curso completado al 100%) ────────
    if (percentage === 100) {
      const evalBanner = document.createElement('div');
      evalBanner.className = 'bg-tertiary-container rounded-xl border border-outline-variant/30 shadow-card px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4';
      evalBanner.innerHTML = `
        <div class="flex items-center gap-3">
          <span class="material-symbols-outlined text-on-tertiary-container flex-shrink-0" style="font-size:28px;font-variation-settings:'FILL' 1">workspace_premium</span>
          <div>
            <p class="font-label-md text-on-tertiary-container font-semibold">¡Completaste todos los módulos!</p>
            <p class="font-label-sm text-on-tertiary-container opacity-80">Presenta la evaluación para obtener tu certificado.</p>
          </div>
        </div>
        <a
          href="#/evaluation/${course.id}"
          class="cursor-pointer flex items-center justify-center gap-2 bg-primary text-on-primary font-label-md py-2.5 px-5 rounded-lg hover:bg-primary-container active:scale-[0.98] transition-all duration-200 min-h-[44px] flex-shrink-0"
        >
          <span class="material-symbols-outlined" style="font-size:18px">assignment</span>
          Ir a la evaluación
        </a>
      `;
      main.appendChild(evalBanner);
    }

    // ── Contenido del módulo ───────────────────────────────────
    const moduleCard = document.createElement('section');
    moduleCard.className = 'bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-card overflow-hidden';
    moduleCard.setAttribute('aria-label', `Contenido del módulo: ${activeModule?.title}`);
    moduleCard.innerHTML = `
      <!-- Header del módulo -->
      <div class="px-6 py-4 border-b border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p class="font-label-sm text-on-surface-variant mb-0.5">
            Módulo ${activeModule?.id} de ${modules.length}
          </p>
          <h2 class="font-headline-md text-on-surface">${activeModule?.title}</h2>
          <p class="font-label-sm text-on-surface-variant mt-1 flex items-center gap-1">
            <span class="material-symbols-outlined" style="font-size:16px">schedule</span>
            ${activeModule?.duration}
          </p>
        </div>
        <button
          type="button"
          id="btn-complete"
          class="cursor-pointer flex items-center gap-2 font-label-md py-2.5 px-5 rounded-lg border transition-all duration-200 min-h-[44px] flex-shrink-0 ${
            isCompleted
              ? 'bg-tertiary-container text-on-tertiary-container border-tertiary-container cursor-default'
              : 'bg-primary text-on-primary border-primary hover:bg-primary-container active:scale-[0.98]'
          }"
          ${isCompleted ? 'aria-disabled="true"' : ''}
          aria-label="${isCompleted ? 'Módulo completado' : 'Marcar módulo como completado'}"
        >
          <span class="material-symbols-outlined" style="font-size:18px;font-variation-settings:'FILL' ${isCompleted ? '1' : '0'}">
            ${isCompleted ? 'check_circle' : 'radio_button_unchecked'}
          </span>
          ${isCompleted ? 'Completado' : 'Marcar como completado'}
        </button>
      </div>

      <!-- Contenido HTML del módulo -->
      <div class="px-6 py-6 font-body-md text-on-surface leading-relaxed">
        ${activeModule?.content || '<p>Contenido no disponible.</p>'}
      </div>

      <!-- Siguiente módulo -->
      ${_nextModuleButton(modules, activeModuleId)}
    `;
    main.appendChild(moduleCard);

    // ── Eventos ───────────────────────────────────────────────
    main.querySelector('#open-sidebar')?.addEventListener('click', (e) => {
      const panel   = document.getElementById('sidebar-panel');
      const overlay = document.getElementById('sidebar-overlay');
      panel?.classList.remove('-translate-x-full');
      overlay?.classList.remove('hidden');
      e.currentTarget.setAttribute('aria-expanded', 'true');
    });

    const btnComplete = main.querySelector('#btn-complete');
    if (btnComplete && !isCompleted) {
      btnComplete.addEventListener('click', () => {
        btnComplete.disabled = true;
        ProgressService.markModuleComplete(user.id, course.id, activeModuleId);
        Toast.show(`¡Módulo "${activeModule?.title}" completado!`);

        const newPct = ProgressService.getPercentage(user.id, course.id);
        if (newPct === 100) {
          Toast.show('¡Completaste todos los módulos! Vamos a la evaluación.', 'info');
          setTimeout(() => { window.location.hash = `/evaluation/${course.id}`; }, 2000);
        } else {
          renderContent();
        }
      });
    }

    // Siguiente módulo
    main.querySelector('#btn-next-module')?.addEventListener('click', () => {
      const currentIdx = modules.findIndex(m => m.id === activeModuleId);
      if (currentIdx < modules.length - 1) {
        activeModuleId = modules[currentIdx + 1].id;
        renderContent();
      }
    });

    currentMain = main;
    layout.appendChild(main);
  };

  renderContent();
  return page;
}

function _nextModuleButton(modules, activeModuleId) {
  const currentIdx = modules.findIndex(m => m.id === activeModuleId);
  if (currentIdx >= modules.length - 1) return '';
  const next = modules[currentIdx + 1];
  return `
    <div class="px-6 py-4 bg-surface-container-low border-t border-outline-variant/30 flex items-center justify-between gap-3">
      <div>
        <p class="font-label-sm text-on-surface-variant">Siguiente módulo</p>
        <p class="font-label-md text-on-surface">${next.title}</p>
      </div>
      <button
        type="button"
        id="btn-next-module"
        class="cursor-pointer flex items-center gap-2 font-label-md text-secondary hover:text-primary transition-colors min-h-[44px]"
        aria-label="Ir al siguiente módulo: ${next.title}"
      >
        Continuar
        <span class="material-symbols-outlined" style="font-size:18px">arrow_forward</span>
      </button>
    </div>
  `;
}
