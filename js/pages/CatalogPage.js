/**
 * CatalogPage — Catálogo de cursos con filtros y búsqueda.
 * HU01: El estudiante ve cursos disponibles con nombre, descripción y acceso visible.
 */
import { Navbar }        from '../components/Navbar.js';
import { CourseCard }    from '../components/CourseCard.js';
import { HelpTip }       from '../components/HelpTip.js';
import { CourseService } from '../services/CourseService.js';
import { AuthService }   from '../services/AuthService.js';
import { ProgressService } from '../services/ProgressService.js';

export function CatalogPage() {
  const user       = AuthService.getCurrentUser();
  const categories = CourseService.getCategories();
  let   activeCategory = 'Todos';
  let   searchQuery    = '';

  const page = document.createElement('div');
  page.className = 'min-h-screen bg-surface flex flex-col';

  // ── Navbar ────────────────────────────────────────────────
  page.appendChild(Navbar({ activePage: 'catalog' }));

  // ── Contenido principal ───────────────────────────────────
  const main = document.createElement('main');
  main.id = 'main-content';
  main.className = 'flex-1 max-w-container mx-auto w-full px-margin-mobile md:px-margin-desktop py-8';

  // Hero
  const hero = document.createElement('header');
  hero.className = 'mb-8';
  hero.innerHTML = `
    <h1 class="font-headline-xl text-on-surface mb-2">Catálogo de cursos</h1>
    <p class="font-body-lg text-on-surface-variant">Elige un curso y comienza a aprender a tu propio ritmo.</p>
  `;
  main.appendChild(hero);

  // HelpTip
  main.appendChild(HelpTip('Haz clic en "Ver curso" para comenzar. Tu progreso se guarda automáticamente.'));

  // Controles: búsqueda + filtros
  const controls = document.createElement('div');
  controls.className = 'flex flex-col sm:flex-row gap-4 mb-6';
  controls.innerHTML = `
    <!-- Búsqueda -->
    <div class="relative flex-1">
      <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" style="font-size:20px">search</span>
      <input
        id="catalog-search"
        type="search"
        placeholder="Buscar cursos, temas o instructores..."
        aria-label="Buscar cursos"
        class="input-glow w-full pl-10 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-secondary transition-colors min-h-[44px]"
      />
    </div>

    <!-- Categorías -->
    <div class="flex gap-2 flex-wrap" role="group" aria-label="Filtrar por categoría">
      ${categories.map(cat => `
        <button
          type="button"
          data-category="${cat}"
          class="cursor-pointer category-pill font-label-md px-4 py-2 rounded-full border transition-colors min-h-[44px] ${
            cat === 'Todos'
              ? 'bg-primary text-on-primary border-primary'
              : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-secondary hover:text-secondary'
          }"
          aria-pressed="${cat === 'Todos'}"
        >${cat}</button>
      `).join('')}
    </div>
  `;
  main.appendChild(controls);

  // Grid de cursos
  const grid = document.createElement('div');
  grid.id = 'courses-grid';
  grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter';
  grid.setAttribute('aria-live', 'polite');
  grid.setAttribute('aria-label', 'Lista de cursos');
  main.appendChild(grid);

  page.appendChild(main);

  // ── Footer ────────────────────────────────────────────────
  const footer = document.createElement('footer');
  footer.className = 'border-t border-outline-variant/40 py-6 text-center';
  footer.innerHTML = `<p class="font-label-sm text-on-surface-variant">© 2025 EduSphere LMS — Todos los derechos reservados</p>`;
  page.appendChild(footer);

  // ── Render de tarjetas ────────────────────────────────────
  const renderCourses = () => {
    let courses = CourseService.filterByCategory(activeCategory);
    if (searchQuery) courses = courses.filter(c =>
      c.title.toLowerCase().includes(searchQuery) ||
      c.description.toLowerCase().includes(searchQuery) ||
      c.instructor.toLowerCase().includes(searchQuery)
    );

    grid.innerHTML = '';
    if (courses.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full flex flex-col items-center py-16 gap-4 text-on-surface-variant">
          <span class="material-symbols-outlined" style="font-size:48px">search_off</span>
          <p class="font-body-lg">No se encontraron cursos para tu búsqueda.</p>
          <button type="button" id="clear-search" class="cursor-pointer font-label-md text-secondary hover:text-primary transition-colors">
            Limpiar filtros
          </button>
        </div>
      `;
      grid.querySelector('#clear-search')?.addEventListener('click', () => {
        searchQuery = '';
        activeCategory = 'Todos';
        page.querySelector('#catalog-search').value = '';
        updatePills('Todos');
        renderCourses();
      });
      return;
    }

    courses.forEach(course => {
      const progress = user ? ProgressService.getPercentage(user.id, course.id) : 0;
      grid.appendChild(CourseCard(course, progress));
    });
  };

  const updatePills = (selected) => {
    page.querySelectorAll('.category-pill').forEach(btn => {
      const isActive = btn.dataset.category === selected;
      btn.className = `cursor-pointer category-pill font-label-md px-4 py-2 rounded-full border transition-colors min-h-[44px] ${
        isActive
          ? 'bg-primary text-on-primary border-primary'
          : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-secondary hover:text-secondary'
      }`;
      btn.setAttribute('aria-pressed', String(isActive));
    });
  };

  // ── Event listeners ───────────────────────────────────────
  controls.querySelectorAll('.category-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      updatePills(activeCategory);
      renderCourses();
    });
  });

  let searchTimer;
  controls.querySelector('#catalog-search').addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderCourses();
    }, 300);
  });

  renderCourses();
  return page;
}
