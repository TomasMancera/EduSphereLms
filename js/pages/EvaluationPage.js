/**
 * EvaluationPage — Evaluación del curso con timer y opciones de radio estilizadas.
 * Sin navbar global. Timer de 10 minutos.
 */
import { CourseService }   from '../services/CourseService.js';
import { AuthService }     from '../services/AuthService.js';
import { ProgressService } from '../services/ProgressService.js';

const TIMER_SECONDS = 10 * 60;

const escHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function EvaluationPage({ courseId }) {
  const course = CourseService.getById(courseId);
  if (!course) {
    const err = document.createElement('div');
    err.className = 'min-h-screen flex items-center justify-center';
    err.innerHTML = `<p class="font-body-lg text-error">Curso no encontrado. <a href="#/catalog" class="text-secondary underline">Volver</a></p>`;
    return err;
  }

  const user  = AuthService.getCurrentUser();
  const quiz  = CourseService.getQuiz(courseId);
  const total = quiz.length;

  let currentIdx    = 0;
  let selectedOption = null;
  let correctCount  = 0;
  let timerInterval = null;
  let secondsLeft   = TIMER_SECONDS;

  const page = document.createElement('div');
  page.className = 'min-h-screen bg-surface flex flex-col';

  // ── Header de evaluación (sin nav global) ─────────────────
  const header = document.createElement('header');
  header.className = 'sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant/40 shadow-card';
  header.innerHTML = `
    <div class="max-w-[720px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <a href="#/course/${courseId}" class="cursor-pointer flex items-center gap-2 font-label-md text-on-surface-variant hover:text-secondary transition-colors min-h-[44px]" aria-label="Salir de la evaluación">
        <span class="material-symbols-outlined" style="font-size:20px">close</span>
        <span class="hidden sm:inline">Salir</span>
      </a>
      <h1 class="font-headline-md text-on-surface text-center flex-1">Evaluación del curso</h1>
      <div class="flex items-center gap-2 font-label-md text-on-surface-variant min-h-[44px]">
        <span class="material-symbols-outlined text-secondary" style="font-size:20px">timer</span>
        <span id="timer-display" aria-live="polite" aria-label="Tiempo restante">10:00</span>
      </div>
    </div>
  `;
  page.appendChild(header);

  // ── Contenido ─────────────────────────────────────────────
  const main = document.createElement('main');
  main.id = 'main-content';
  main.className = 'flex-1 flex flex-col items-center px-4 py-8';

  const container = document.createElement('div');
  container.className = 'w-full max-w-[720px] flex flex-col gap-6';
  main.appendChild(container);
  page.appendChild(main);

  // ── Render de pregunta ────────────────────────────────────
  const renderQuestion = () => {
    selectedOption = null;
    const q = quiz[currentIdx];
    container.innerHTML = `
      <!-- Progreso del quiz -->
      <div class="flex flex-col gap-2">
        <div class="flex justify-between items-center">
          <span class="font-label-md text-on-surface-variant">Pregunta ${currentIdx + 1} de ${total}</span>
          <span class="font-label-sm text-primary font-bold">${Math.round(((currentIdx) / total) * 100)}% completado</span>
        </div>
        <div class="h-2 bg-surface-container rounded-full overflow-hidden" role="progressbar" aria-valuenow="${currentIdx}" aria-valuemax="${total}">
          <div class="progress-fill h-full bg-secondary rounded-full" style="width:${(currentIdx / total) * 100}%"></div>
        </div>
      </div>

      <!-- Pregunta -->
      <div class="bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-card p-6">
        <h2 class="font-headline-md text-on-surface mb-6">${q.question}</h2>

        <!-- Opciones -->
        <form id="quiz-form" aria-label="Opciones de respuesta">
          <div class="flex flex-col gap-3" role="radiogroup" aria-label="Selecciona una respuesta">
            ${q.options.map((opt, i) => `
              <div>
                <input type="radio" id="opt-${i}" name="answer" value="${i}" class="sr-only" aria-describedby="opt-text-${i}" />
                <label for="opt-${i}" class="option-card group" aria-label="Opción ${String.fromCharCode(65 + i)}: ${escHtml(opt)}">
                  <span class="option-letter" aria-hidden="true">${String.fromCharCode(65 + i)}</span>
                  <span id="opt-text-${i}" class="font-body-md text-on-surface flex-1">${escHtml(opt)}</span>
                  <span class="option-check material-symbols-outlined" aria-hidden="true" style="font-variation-settings:'FILL' 1">check_circle</span>
                </label>
              </div>
            `).join('')}
          </div>
        </form>
      </div>

      <!-- Footer: indicador de progreso y botón -->
      <div class="flex flex-col gap-3">
        <div class="flex items-center gap-2 justify-center text-on-surface-variant font-label-sm">
          <span class="material-symbols-outlined" style="font-size:16px">lock</span>
          Tu progreso se guarda automáticamente
        </div>
        <button
          type="button"
          id="btn-next"
          disabled
          class="w-full flex items-center justify-center gap-2 font-label-md py-3 px-4 rounded-lg transition-all duration-200 min-h-[44px] bg-primary text-on-primary opacity-40 cursor-not-allowed"
          aria-disabled="true"
        >
          ${currentIdx < total - 1 ? 'Siguiente pregunta' : 'Ver resultados'}
          <span class="material-symbols-outlined" style="font-size:18px">arrow_forward</span>
        </button>
      </div>
    `;

    // Habilitar botón cuando se selecciona una opción
    container.querySelectorAll('input[name="answer"]').forEach(radio => {
      radio.addEventListener('change', () => {
        selectedOption = Number(radio.value);
        const btn = container.querySelector('#btn-next');
        btn.disabled = false;
        btn.removeAttribute('aria-disabled');
        btn.classList.remove('opacity-40', 'cursor-not-allowed');
      });
    });

    container.querySelector('#btn-next').addEventListener('click', handleNext);
  };

  const handleNext = () => {
    if (selectedOption === null) return;
    if (quiz[currentIdx].correct === selectedOption) correctCount++;

    currentIdx++;
    if (currentIdx < total) {
      renderQuestion();
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    clearInterval(timerInterval);
    const score  = Math.round((correctCount / total) * 100);
    const passed = score >= 60;
    ProgressService.saveQuizScore(user.id, course.id, score);
    renderResults(score, passed);
  };

  const renderResults = (score, passed) => {
    container.innerHTML = `
      <div class="bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-card overflow-hidden">

        <!-- Banner de resultado -->
        <div class="px-8 py-8 text-center ${passed ? 'bg-tertiary-container' : 'bg-error-container'}">
          <span class="material-symbols-outlined block mb-3 ${passed ? 'text-on-tertiary-container' : 'text-on-error-container'}"
            style="font-size:64px;font-variation-settings:'FILL' 1">
            ${passed ? 'workspace_premium' : 'sentiment_dissatisfied'}
          </span>
          <h2 class="font-headline-lg ${passed ? 'text-on-tertiary-container' : 'text-on-error-container'} mb-1">
            ${passed ? '¡Felicitaciones!' : 'Sigue practicando'}
          </h2>
          <p class="font-body-md ${passed ? 'text-on-tertiary-container' : 'text-on-error-container'} opacity-90">
            ${passed
              ? 'Aprobaste la evaluación. ¡Buen trabajo!'
              : 'No alcanzaste el puntaje mínimo esta vez. Puedes volver a intentarlo.'}
          </p>
        </div>

        <!-- Estadísticas -->
        <div class="px-8 py-6 flex flex-col gap-5">
          <div class="grid grid-cols-3 gap-4 text-center">
            <div class="bg-surface-container-low rounded-xl p-4">
              <p class="font-headline-xl text-primary">${score}%</p>
              <p class="font-label-md text-on-surface-variant mt-1">Puntaje</p>
            </div>
            <div class="bg-surface-container-low rounded-xl p-4">
              <p class="font-headline-xl ${passed ? 'text-on-tertiary-container' : 'text-error'}">${correctCount}</p>
              <p class="font-label-md text-on-surface-variant mt-1">Correctas</p>
            </div>
            <div class="bg-surface-container-low rounded-xl p-4">
              <p class="font-headline-xl text-on-surface-variant">${total - correctCount}</p>
              <p class="font-label-md text-on-surface-variant mt-1">Incorrectas</p>
            </div>
          </div>

          <!-- Mínimo requerido -->
          <div class="flex items-center gap-3 bg-surface-container-low rounded-xl p-4">
            <span class="material-symbols-outlined text-on-surface-variant flex-shrink-0" style="font-size:20px">info</span>
            <p class="font-label-md text-on-surface-variant">
              Puntaje mínimo para aprobar: <strong class="text-on-surface">60%</strong>
              &nbsp;·&nbsp; Obtuviste: <strong class="${passed ? 'text-on-tertiary-container' : 'text-error'}">${score}%</strong>
            </p>
          </div>

          <!-- Acciones -->
          <div class="flex flex-col sm:flex-row gap-3 mt-2">
            ${passed
              ? `<a href="#/certificate/${courseId}"
                  class="cursor-pointer flex-1 flex items-center justify-center gap-2 bg-primary text-on-primary font-label-md py-3 px-5 rounded-lg hover:bg-primary-container active:scale-[0.98] transition-all duration-200 min-h-[44px]">
                  <span class="material-symbols-outlined" style="font-size:18px;font-variation-settings:'FILL' 1">workspace_premium</span>
                  Ver mi certificado
                </a>`
              : ''}
            <button type="button" id="btn-retry"
                class="cursor-pointer flex-1 flex items-center justify-center gap-2 ${passed ? 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container' : 'bg-primary text-on-primary hover:bg-primary-container'} font-label-md py-3 px-5 rounded-lg active:scale-[0.98] transition-all duration-200 min-h-[44px]">
              <span class="material-symbols-outlined" style="font-size:18px">replay</span>
              Volver a intentarlo
            </button>
            <a href="#/course/${courseId}"
              class="cursor-pointer flex-1 flex items-center justify-center gap-2 border border-outline-variant bg-surface-container-lowest text-on-surface font-label-md py-3 px-5 rounded-lg hover:bg-surface-container transition-colors min-h-[44px]">
              <span class="material-symbols-outlined" style="font-size:18px">menu_book</span>
              Revisar el curso
            </a>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#btn-retry')?.addEventListener('click', () => {
      currentIdx     = 0;
      correctCount   = 0;
      selectedOption = null;
      secondsLeft    = TIMER_SECONDS;
      const display  = header.querySelector('#timer-display');
      if (display) display.textContent = '10:00';
      display?.classList.remove('text-error');
      startTimer();
      renderQuestion();
    });
  };

  // ── Timer ─────────────────────────────────────────────────
  const startTimer = () => {
    const display = header.querySelector('#timer-display');
    timerInterval = setInterval(() => {
      secondsLeft--;
      const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
      const s = String(secondsLeft % 60).padStart(2, '0');
      display.textContent = `${m}:${s}`;
      if (secondsLeft <= 60) display.classList.add('text-error');
      if (secondsLeft <= 0) finishQuiz();
    }, 1000);
  };

  renderQuestion();
  startTimer();

  // Limpiar timer si el usuario navega fuera
  page.addEventListener('remove', () => clearInterval(timerInterval));

  return page;
}
