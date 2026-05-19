/**
 * CertificatePage — Pantalla visual de certificado simulado.
 * Muestra nombre del estudiante, curso completado y score.
 */
import { Navbar }          from '../components/Navbar.js';
import { HelpTip }         from '../components/HelpTip.js';
import { CourseService }   from '../services/CourseService.js';
import { AuthService }     from '../services/AuthService.js';
import { ProgressService } from '../services/ProgressService.js';

export function CertificatePage({ courseId }) {
  const course = CourseService.getById(courseId);
  const user   = AuthService.getCurrentUser();
  const prog   = ProgressService.getProgress(user?.id, courseId);
  const score  = prog?.quizScore ?? 0;

  const page = document.createElement('div');
  page.className = 'min-h-screen bg-surface flex flex-col';

  page.appendChild(Navbar({ activePage: 'catalog' }));

  const main = document.createElement('main');
  main.id = 'main-content';
  main.className = 'flex-1 flex flex-col items-center justify-center px-4 py-10 gap-6';

  main.appendChild(HelpTip('¡Felicitaciones! Puedes volver al catálogo para seguir aprendiendo nuevos temas.'));

  main.innerHTML += `
    <div class="w-full max-w-[600px] bg-surface-container-lowest rounded-xl shadow-modal border border-outline-variant/30 overflow-hidden">
      <!-- Header del certificado -->
      <div class="bg-primary px-8 py-6 text-center">
        <span class="material-symbols-outlined text-on-primary mb-2 block" style="font-size:56px;font-variation-settings:'FILL' 1">workspace_premium</span>
        <h1 class="font-headline-lg text-on-primary">Certificado de finalización</h1>
      </div>

      <!-- Cuerpo -->
      <div class="px-8 py-8 flex flex-col gap-6 text-center">
        <div>
          <p class="font-body-md text-on-surface-variant mb-1">Este certificado se otorga a</p>
          <p class="font-headline-xl text-primary">${user?.name || 'Estudiante'}</p>
        </div>

        <div>
          <p class="font-body-md text-on-surface-variant mb-1">por completar exitosamente el curso</p>
          <p class="font-headline-md text-on-surface">${course?.title || 'Curso'}</p>
          <p class="font-label-md text-on-surface-variant mt-1">${course?.instructor || ''}</p>
        </div>

        <!-- Score -->
        <div class="bg-surface-container-low rounded-xl p-5 flex items-center justify-center gap-4">
          <div class="text-center">
            <p class="font-headline-xl text-primary">${score}%</p>
            <p class="font-label-md text-on-surface-variant">Puntaje obtenido</p>
          </div>
          <div class="w-px h-12 bg-outline-variant/50" aria-hidden="true"></div>
          <div class="text-center">
            <p class="font-headline-xl text-on-tertiary-container">${course?.modules?.length || 0}</p>
            <p class="font-label-md text-on-surface-variant">Módulos completados</p>
          </div>
          <div class="w-px h-12 bg-outline-variant/50" aria-hidden="true"></div>
          <div class="text-center">
            <p class="font-headline-xl text-secondary">${course?.duration || ''}</p>
            <p class="font-label-md text-on-surface-variant">Duración total</p>
          </div>
        </div>

        <!-- Fecha -->
        <p class="font-label-sm text-on-surface-variant">
          Emitido el ${new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>

        <!-- Acciones -->
        <div class="flex flex-col sm:flex-row gap-3 justify-center mt-2">
          <a
            href="#/catalog"
            class="cursor-pointer flex items-center justify-center gap-2 bg-primary text-on-primary font-label-md py-3 px-6 rounded-lg hover:bg-primary-container active:scale-[0.98] transition-all duration-200 min-h-[44px]"
          >
            <span class="material-symbols-outlined" style="font-size:18px">menu_book</span>
            Ver más cursos
          </a>
          <a
            href="#/course/${courseId}"
            class="cursor-pointer flex items-center justify-center gap-2 border border-outline-variant bg-surface-container-lowest text-on-surface font-label-md py-3 px-6 rounded-lg hover:bg-surface-container transition-colors min-h-[44px]"
          >
            <span class="material-symbols-outlined" style="font-size:18px">replay</span>
            Revisar curso
          </a>
        </div>
      </div>

      <!-- Footer del certificado -->
      <div class="bg-surface-container-low px-8 py-4 border-t border-outline-variant/30 flex items-center justify-center gap-2">
        <span class="material-symbols-outlined text-secondary" style="font-size:18px;font-variation-settings:'FILL' 1">verified</span>
        <p class="font-label-sm text-on-surface-variant">Certificado verificado por EduSphere LMS</p>
      </div>
    </div>
  `;

  return page;
}
