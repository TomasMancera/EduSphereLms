/**
 * CourseCard — Tarjeta de curso para el catálogo.
 * @param {object} course - Objeto de curso
 * @param {number} progress - Porcentaje de avance (0-100)
 */
export function CourseCard(course, progress = 0) {
  const el = document.createElement('article');
  el.className = 'course-card-hover bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-card overflow-hidden flex flex-col';
  el.setAttribute('aria-label', `Curso: ${course.title}`);

  const progressBar = progress > 0
    ? `<div class="mt-2">
        <div class="flex justify-between mb-1">
          <span class="font-label-sm text-on-surface-variant">Avance</span>
          <span class="font-label-sm text-primary font-bold">${progress}%</span>
        </div>
        <div class="h-1.5 bg-surface-container rounded-full overflow-hidden">
          <div class="progress-fill h-full bg-secondary rounded-full" style="width:${progress}%"></div>
        </div>
      </div>`
    : '';

  el.innerHTML = `
    <div class="relative overflow-hidden h-48 bg-surface-container flex-shrink-0">
      <img
        src="${course.image}"
        alt=""
        loading="lazy"
        width="640"
        height="360"
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span class="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface font-label-sm px-2 py-0.5 rounded-full border border-outline-variant/40">
        ${course.category}
      </span>
    </div>

    <div class="flex flex-col flex-1 p-4 gap-2">
      <h3 class="font-headline-md text-on-surface line-clamp-2 leading-snug">${course.title}</h3>
      <p class="font-body-md text-on-surface-variant line-clamp-2 flex-1">${course.description}</p>

      <div class="flex items-center gap-4 text-on-surface-variant mt-1">
        <span class="flex items-center gap-1 font-label-sm">
          <span class="material-symbols-outlined" style="font-size:16px">schedule</span>
          ${course.duration}
        </span>
        <span class="flex items-center gap-1 font-label-sm">
          <span class="material-symbols-outlined" style="font-size:16px">person</span>
          ${course.instructor}
        </span>
      </div>

      ${progressBar}

      <a
        href="#/course/${course.id}"
        class="cursor-pointer mt-2 w-full flex items-center justify-center gap-2 bg-primary text-on-primary font-label-md py-2.5 px-4 rounded-lg hover:bg-primary-container active:scale-[0.98] transition-all duration-200 min-h-[44px]"
        aria-label="Ver curso: ${course.title}"
      >
        <span>${progress > 0 ? 'Continuar' : 'Ver curso'}</span>
        <span class="material-symbols-outlined" style="font-size:18px">arrow_forward</span>
      </a>
    </div>
  `;

  return el;
}
