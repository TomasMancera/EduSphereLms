/**
 * ProgressBar — Barra de progreso reutilizable.
 * @param {number} percentage - 0 a 100
 * @param {string} label - Texto del label (ej. "Tu avance")
 */
export function ProgressBar(percentage, label = 'Tu avance') {
  const pct = Math.min(100, Math.max(0, percentage));
  const colorClass = pct === 100 ? 'bg-on-tertiary-container' : 'bg-secondary';

  const el = document.createElement('div');
  el.className = 'flex flex-col gap-1';
  el.innerHTML = `
    <div class="flex justify-between items-center">
      <span class="font-label-md text-on-surface-variant">${label}</span>
      <span class="font-label-sm text-primary font-bold" aria-live="polite" aria-atomic="true">${pct}% completado</span>
    </div>
    <div class="h-2 bg-surface-container rounded-full overflow-hidden" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${label}: ${pct}%">
      <div class="progress-fill h-full ${colorClass} rounded-full" style="width: ${pct}%"></div>
    </div>
  `;
  return el;
}
