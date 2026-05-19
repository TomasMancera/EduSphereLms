/**
 * HelpTip — Mensaje de ayuda contextual para usuarios novatos (RF05).
 * Descartable. Se oculta al hacer clic en el botón de cierre.
 */
export function HelpTip(message) {
  const el = document.createElement('div');
  el.className = 'flex items-start gap-3 bg-secondary-fixed/40 border border-secondary/20 rounded-xl px-4 py-3 mb-4';
  el.setAttribute('role', 'note');
  el.innerHTML = `
    <span class="material-symbols-outlined text-secondary mt-0.5 flex-shrink-0" style="font-size:20px">help_outline</span>
    <p class="font-label-md text-on-surface flex-1">${message}</p>
    <button
      type="button"
      aria-label="Cerrar mensaje de ayuda"
      class="flex-shrink-0 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
    >
      <span class="material-symbols-outlined" style="font-size:18px">close</span>
    </button>
  `;

  el.querySelector('button').addEventListener('click', () => {
    el.style.transition = 'opacity 200ms ease-out';
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 200);
  });

  return el;
}
