/**
 * TeacherPanel — Panel docente con cursos activos, progreso de estudiantes
 * y herramientas de creación de contenido.
 */
import { Navbar }        from '../components/Navbar.js';
import { HelpTip }       from '../components/HelpTip.js';
import { Toast }         from '../components/Toast.js';
import { CourseService } from '../services/CourseService.js';
import { AuthService }   from '../services/AuthService.js';
import { StorageService } from '../services/StorageService.js';
import { ProgressService } from '../services/ProgressService.js';

export function TeacherPanel() {
  const user    = AuthService.getCurrentUser();
  const courses = CourseService.getAll();
  const students = _getStudentProgress(courses);

  const page = document.createElement('div');
  page.className = 'min-h-screen bg-surface flex flex-col';

  page.appendChild(Navbar({ activePage: 'teacher' }));

  const main = document.createElement('main');
  main.id = 'main-content';
  main.className = 'flex-1 max-w-container mx-auto w-full px-margin-mobile md:px-margin-desktop py-8 flex flex-col gap-8';

  // ── Header ────────────────────────────────────────────────
  const header = document.createElement('div');
  header.className = 'flex flex-col sm:flex-row sm:items-center justify-between gap-4';
  header.innerHTML = `
    <div>
      <h1 class="font-headline-xl text-on-surface">Panel docente</h1>
      <p class="font-body-md text-on-surface-variant mt-1">Bienvenido, ${user?.name || 'Docente'}. Aquí puedes gestionar tus cursos y estudiantes.</p>
    </div>
    <button
      type="button"
      id="btn-create-course"
      class="cursor-pointer flex items-center gap-2 bg-primary text-on-primary font-label-md py-2.5 px-5 rounded-lg hover:bg-primary-container active:scale-[0.98] transition-all duration-200 min-h-[44px]"
    >
      <span class="material-symbols-outlined" style="font-size:18px">add</span>
      Nuevo curso
    </button>
  `;
  main.appendChild(header);

  main.appendChild(HelpTip('Desde aquí puedes revisar el avance de tus estudiantes y crear nuevo contenido para tus cursos.'));

  // ── Grid principal ────────────────────────────────────────
  const grid = document.createElement('div');
  grid.className = 'grid grid-cols-1 lg:grid-cols-3 gap-gutter';

  // ── Cursos activos (2/3 del grid) ─────────────────────────
  const coursesSection = document.createElement('section');
  coursesSection.className = 'lg:col-span-2 bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-card overflow-hidden';
  coursesSection.setAttribute('aria-label', 'Cursos activos');
  coursesSection.innerHTML = `
    <div class="px-6 py-4 border-b border-outline-variant/30 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="material-symbols-outlined text-secondary" style="font-size:20px">video_library</span>
        <h2 class="font-headline-md text-on-surface">Cursos activos</h2>
      </div>
      <a href="#/catalog" class="font-label-md text-secondary hover:text-primary transition-colors">Ver todos</a>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
      ${courses.slice(0, 4).map(course => {
        const avgProgress = _avgProgress(course.id, students);
        const barColor = avgProgress >= 70 ? 'bg-on-tertiary-container' : avgProgress >= 40 ? 'bg-secondary' : 'bg-error';
        return `
          <article class="rounded-xl border border-outline-variant/30 overflow-hidden hover:shadow-card-hover transition-shadow cursor-pointer group">
            <div class="relative overflow-hidden h-32">
              <img src="${course.image}" alt="" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <span class="absolute top-2 right-2 bg-surface-container-lowest/90 backdrop-blur-sm font-label-sm px-2 py-0.5 rounded-full">
                ${students.filter(s => s.courseId === course.id).length} estudiantes
              </span>
            </div>
            <div class="p-3">
              <p class="font-label-md text-on-surface line-clamp-1 mb-2">${course.title}</p>
              <div class="flex justify-between items-center mb-1">
                <span class="font-label-sm text-on-surface-variant">Progreso promedio</span>
                <span class="font-label-sm text-primary font-bold">${avgProgress}%</span>
              </div>
              <div class="h-1.5 bg-surface-container rounded-full overflow-hidden">
                <div class="progress-fill h-full ${barColor} rounded-full" style="width:${avgProgress}%"></div>
              </div>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
  grid.appendChild(coursesSection);

  // ── Upload simulado (1/3) ─────────────────────────────────
  const uploadSection = document.createElement('section');
  uploadSection.className = 'bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-card p-6 flex flex-col gap-4';
  uploadSection.setAttribute('aria-label', 'Subir contenido');
  uploadSection.innerHTML = `
    <div class="flex items-center gap-2">
      <span class="material-symbols-outlined text-secondary" style="font-size:20px">cloud_upload</span>
      <h2 class="font-headline-md text-on-surface">Subir contenido</h2>
    </div>
    <div
      id="drop-zone"
      class="drop-zone p-8 flex flex-col items-center gap-3 cursor-pointer"
      role="button"
      aria-label="Zona de carga de archivos. Haz clic o arrastra un archivo"
      tabindex="0"
    >
      <span class="material-symbols-outlined text-on-surface-variant" style="font-size:48px">upload_file</span>
      <p class="font-label-md text-on-surface text-center">Haz clic o arrastra tu archivo aquí</p>
      <p class="font-label-sm text-on-surface-variant text-center">Video, PDF o SCORM</p>
    </div>
    <p id="upload-feedback" class="font-label-sm text-on-tertiary-container hidden text-center"></p>
  `;
  grid.appendChild(uploadSection);
  main.appendChild(grid);

  // ── Tabla de progreso de estudiantes ──────────────────────
  const tableSection = document.createElement('section');
  tableSection.setAttribute('aria-label', 'Progreso de estudiantes');
  tableSection.innerHTML = `
    <div class="bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-card overflow-hidden">
      <div class="px-6 py-4 border-b border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-secondary" style="font-size:20px">monitoring</span>
          <h2 class="font-headline-md text-on-surface">Progreso de estudiantes</h2>
        </div>
        <div class="relative">
          <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" style="font-size:16px">search</span>
          <input
            type="search"
            id="student-search"
            placeholder="Buscar estudiante..."
            aria-label="Buscar estudiante"
            class="input-glow pl-8 pr-4 py-2 border border-outline-variant rounded-lg font-label-md text-on-surface focus:border-secondary transition-colors min-h-[44px]"
          />
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full" aria-label="Tabla de progreso de estudiantes">
          <thead class="bg-surface-container-low">
            <tr>
              <th scope="col" class="py-3 px-6 text-left font-label-md text-on-surface-variant">Estudiante</th>
              <th scope="col" class="py-3 px-6 text-left font-label-md text-on-surface-variant">Curso</th>
              <th scope="col" class="py-3 px-6 text-left font-label-md text-on-surface-variant">Progreso</th>
              <th scope="col" class="py-3 px-6 text-left font-label-md text-on-surface-variant">Quiz</th>
              <th scope="col" class="py-3 px-6 text-left font-label-md text-on-surface-variant">Estado</th>
            </tr>
          </thead>
          <tbody id="students-tbody" class="divide-y divide-outline-variant/30">
            ${_renderStudentRows(students, courses)}
          </tbody>
        </table>
        ${students.length === 0
          ? `<div class="py-12 text-center text-on-surface-variant">
              <span class="material-symbols-outlined block mb-2" style="font-size:40px">person_search</span>
              <p class="font-body-md">Aún no hay estudiantes registrados con progreso.</p>
             </div>`
          : ''}
      </div>
    </div>
  `;
  main.appendChild(tableSection);

  // ── Herramientas de creación ───────────────────────────────
  const toolsGrid = document.createElement('div');
  toolsGrid.className = 'grid grid-cols-1 md:grid-cols-2 gap-gutter';

  // Formulario: agregar módulo
  const moduleForm = _createModuleForm();
  toolsGrid.appendChild(moduleForm);

  // Formulario: agregar pregunta
  const quizForm = _createQuizForm();
  toolsGrid.appendChild(quizForm);

  main.appendChild(toolsGrid);
  page.appendChild(main);

  // ── Footer ────────────────────────────────────────────────
  const footer = document.createElement('footer');
  footer.className = 'border-t border-outline-variant/40 py-6 text-center';
  footer.innerHTML = `<p class="font-label-sm text-on-surface-variant">© 2025 EduSphere LMS</p>`;
  page.appendChild(footer);

  // ── Event listeners ───────────────────────────────────────
  page.querySelector('#btn-create-course').addEventListener('click', () => {
    Toast.show('Funcionalidad de creación de cursos próximamente.', 'info');
  });

  const dropZone = page.querySelector('#drop-zone');
  const uploadFeedback = page.querySelector('#upload-feedback');

  ['dragover', 'dragenter'].forEach(evt => {
    dropZone.addEventListener(evt, (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
  });
  ['dragleave', 'dragend', 'drop'].forEach(evt => {
    dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
      if (evt === 'drop') {
        const file = e.dataTransfer?.files?.[0];
        if (file) {
          uploadFeedback.textContent = `Archivo "${file.name}" cargado con éxito (simulado).`;
          uploadFeedback.classList.remove('hidden');
        }
      }
    });
  });
  dropZone.addEventListener('click', () => {
    uploadFeedback.textContent = 'Carga simulada completada.';
    uploadFeedback.classList.remove('hidden');
    setTimeout(() => uploadFeedback.classList.add('hidden'), 3000);
  });
  dropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') dropZone.click();
  });

  // Búsqueda de estudiantes
  page.querySelector('#student-search').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const tbody = page.querySelector('#students-tbody');
    tbody.querySelectorAll('tr').forEach(row => {
      const name = row.querySelector('[data-name]')?.dataset.name?.toLowerCase() || '';
      row.style.display = name.includes(q) ? '' : 'none';
    });
  });

  return page;
}

// ── Helpers ────────────────────────────────────────────────

function _getStudentProgress(courses) {
  const users    = StorageService.get('edu_users') || [];
  const allProg  = StorageService.get('edu_progress') || {};
  const students = [];

  users.filter(u => u.role === 'student').forEach(user => {
    courses.forEach(course => {
      const key  = `${user.id}_${course.id}`;
      const prog = allProg[key];
      if (prog) {
        students.push({
          userId:   user.id,
          name:     user.name,
          email:    user.email,
          courseId: course.id,
          courseTitle: course.title,
          completed: prog.completedModules?.length || 0,
          total:     course.modules.length,
          score:     prog.quizScore,
        });
      }
    });
  });

  return students;
}

function _avgProgress(courseId, students) {
  const rows = students.filter(s => s.courseId === courseId);
  if (rows.length === 0) return 0;
  const sum = rows.reduce((acc, s) => acc + Math.round((s.completed / s.total) * 100), 0);
  return Math.round(sum / rows.length);
}

function _renderStudentRows(students, courses) {
  if (students.length === 0) return '';

  return students.map(s => {
    const pct = Math.round((s.completed / s.total) * 100);
    const barColor = pct >= 70 ? 'bg-on-tertiary-container' : pct >= 40 ? 'bg-secondary' : 'bg-error';
    const statusLabel = pct === 100
      ? { text: 'Completado', bg: 'bg-tertiary-fixed text-on-tertiary-fixed' }
      : pct >= 50
        ? { text: 'En progreso', bg: 'bg-secondary-fixed text-on-secondary-fixed' }
        : { text: 'Inicio', bg: 'bg-surface-container-high text-on-surface-variant' };
    const initials = s.name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();

    return `
      <tr class="hover:bg-surface-container-lowest transition-colors" data-name="${s.name}">
        <td class="py-4 px-6">
          <div class="flex items-center gap-3" data-name="${s.name}">
            <div class="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0" aria-hidden="true">
              <span class="font-label-sm text-on-secondary-container">${initials}</span>
            </div>
            <div>
              <p class="font-label-md text-on-surface">${s.name}</p>
              <p class="font-label-sm text-on-surface-variant">${s.email}</p>
            </div>
          </div>
        </td>
        <td class="py-4 px-6">
          <p class="font-label-md text-on-surface line-clamp-1">${s.courseTitle}</p>
        </td>
        <td class="py-4 px-6 min-w-[140px]">
          <div class="flex items-center gap-2">
            <div class="flex-1 h-1.5 bg-surface-container rounded-full overflow-hidden">
              <div class="progress-fill h-full ${barColor} rounded-full" style="width:${pct}%"></div>
            </div>
            <span class="font-label-sm text-primary font-bold w-9 text-right">${pct}%</span>
          </div>
        </td>
        <td class="py-4 px-6">
          <span class="font-label-md text-on-surface">${s.score !== null ? `${s.score}%` : '—'}</span>
        </td>
        <td class="py-4 px-6">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label-sm ${statusLabel.bg}">
            ${statusLabel.text}
          </span>
        </td>
      </tr>
    `;
  }).join('');
}

function _createModuleForm() {
  const section = document.createElement('section');
  section.className = 'bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-card p-6 flex flex-col gap-4 relative overflow-hidden';
  section.setAttribute('aria-label', 'Agregar módulo');
  section.innerHTML = `
    <div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" aria-hidden="true"></div>
    <div class="flex items-center gap-2">
      <span class="material-symbols-outlined text-secondary" style="font-size:20px">add_box</span>
      <h2 class="font-headline-md text-on-surface">Agregar módulo</h2>
    </div>
    <form id="module-form" novalidate class="flex flex-col gap-4">
      <div class="flex flex-col gap-1">
        <label for="module-title" class="font-label-md text-on-surface">
          Título del módulo <span class="text-error" aria-hidden="true">*</span>
        </label>
        <input id="module-title" type="text" placeholder="Ej: Introducción a React" required
          class="input-glow w-full px-4 py-3 border border-outline-variant rounded-lg font-body-md text-on-surface focus:border-secondary transition-colors min-h-[44px]"
          aria-required="true" aria-describedby="module-title-error" />
        <p id="module-title-error" class="font-label-sm text-error hidden" role="alert"></p>
      </div>
      <div class="flex flex-col gap-1">
        <label for="module-desc" class="font-label-md text-on-surface">Descripción</label>
        <textarea id="module-desc" rows="3" placeholder="Describe el contenido del módulo..."
          class="input-glow w-full px-4 py-3 border border-outline-variant rounded-lg font-body-md text-on-surface focus:border-secondary transition-colors resize-none"></textarea>
      </div>
      <button type="submit"
        class="cursor-pointer flex items-center justify-center gap-2 bg-secondary-container text-on-secondary-container font-label-md py-2.5 px-5 rounded-lg hover:opacity-90 active:scale-[0.98] transition-all duration-200 min-h-[44px]">
        <span class="material-symbols-outlined" style="font-size:18px">save</span>
        Guardar borrador
      </button>
    </form>
  `;

  section.querySelector('#module-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = section.querySelector('#module-title').value.trim();
    const errEl = section.querySelector('#module-title-error');

    if (!title) {
      errEl.textContent = 'El título es obligatorio.';
      errEl.classList.remove('hidden');
      section.querySelector('#module-title').setAttribute('aria-invalid', 'true');
      section.querySelector('#module-title').focus();
      return;
    }

    errEl.classList.add('hidden');
    section.querySelector('#module-title').removeAttribute('aria-invalid');

    // Persistir en localStorage como borrador
    const drafts = StorageService.get('edu_module_drafts') || [];
    drafts.push({ title, description: section.querySelector('#module-desc').value.trim(), createdAt: new Date().toISOString() });
    StorageService.save('edu_module_drafts', drafts);

    Toast.show(`Módulo "${title}" guardado como borrador.`);
    e.target.reset();
  });

  return section;
}

function _createQuizForm() {
  const section = document.createElement('section');
  section.className = 'bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-card p-6 flex flex-col gap-4 relative overflow-hidden';
  section.setAttribute('aria-label', 'Agregar pregunta al quiz');
  section.innerHTML = `
    <div class="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" aria-hidden="true"></div>
    <div class="flex items-center gap-2">
      <span class="material-symbols-outlined text-secondary" style="font-size:20px">quiz</span>
      <h2 class="font-headline-md text-on-surface">Agregar pregunta</h2>
    </div>
    <form id="quiz-form" novalidate class="flex flex-col gap-4">
      <div class="flex flex-col gap-1">
        <label for="quiz-question" class="font-label-md text-on-surface">
          Pregunta <span class="text-error" aria-hidden="true">*</span>
        </label>
        <input id="quiz-question" type="text" placeholder="¿Qué es...?" required
          class="input-glow w-full px-4 py-3 border border-outline-variant rounded-lg font-body-md text-on-surface focus:border-secondary transition-colors min-h-[44px]"
          aria-required="true" aria-describedby="quiz-question-error" />
        <p id="quiz-question-error" class="font-label-sm text-error hidden" role="alert"></p>
      </div>
      <fieldset>
        <legend class="font-label-md text-on-surface mb-2">Opciones de respuesta</legend>
        <div class="flex flex-col gap-2" id="quiz-options">
          ${['A', 'B', 'C', 'D'].map((letter, i) => `
            <label class="flex items-center gap-2">
              <input type="radio" name="correct-answer" value="${i}" class="accent-primary w-4 h-4" aria-label="Marcar opción ${letter} como correcta" />
              <input type="text" placeholder="Opción ${letter}" aria-label="Opción ${letter}"
                class="input-glow flex-1 px-3 py-2 border border-outline-variant rounded-lg font-body-md text-on-surface focus:border-secondary transition-colors min-h-[44px]" />
            </label>
          `).join('')}
        </div>
      </fieldset>
      <button type="submit"
        class="cursor-pointer flex items-center justify-center gap-2 bg-surface-tint text-on-primary font-label-md py-2.5 px-5 rounded-lg hover:opacity-90 active:scale-[0.98] transition-all duration-200 min-h-[44px]">
        <span class="material-symbols-outlined" style="font-size:18px">add_circle</span>
        Agregar al banco
      </button>
    </form>
  `;

  section.querySelector('#quiz-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const question  = section.querySelector('#quiz-question').value.trim();
    const errEl     = section.querySelector('#quiz-question-error');
    const correct   = section.querySelector('input[name="correct-answer"]:checked');
    const optInputs = section.querySelectorAll('#quiz-options input[type="text"]');
    const options   = [...optInputs].map(i => i.value.trim());

    if (!question) {
      errEl.textContent = 'La pregunta es obligatoria.';
      errEl.classList.remove('hidden');
      section.querySelector('#quiz-question').setAttribute('aria-invalid', 'true');
      section.querySelector('#quiz-question').focus();
      return;
    }

    errEl.classList.add('hidden');
    section.querySelector('#quiz-question').removeAttribute('aria-invalid');

    const bank = StorageService.get('edu_quiz_bank') || [];
    bank.push({ question, options, correct: correct ? Number(correct.value) : 0, createdAt: new Date().toISOString() });
    StorageService.save('edu_quiz_bank', bank);

    Toast.show('Pregunta agregada al banco de preguntas.');
    e.target.reset();
  });

  return section;
}
