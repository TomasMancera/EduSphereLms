/**
 * Toast — Notificación temporal de confirmación.
 * Auto-dismiss en 3 segundos. Accesible con aria-live en el contenedor.
 */
export const Toast = {
  show(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const colors = {
      success: 'bg-tertiary-container text-on-tertiary-container',
      error:   'bg-error-container text-on-error-container',
      info:    'bg-secondary-container text-on-secondary-container',
    };
    const icons = {
      success: 'check_circle',
      error:   'error',
      info:    'info',
    };

    const toast = document.createElement('div');
    toast.className = `toast-enter pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-modal max-w-xs ${colors[type] || colors.success}`;
    toast.innerHTML = `
      <span class="material-symbols-outlined" style="font-size:20px;font-variation-settings:'FILL' 1">${icons[type] || icons.success}</span>
      <span class="font-label-md flex-1">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.replace('toast-enter', 'toast-leave');
      toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, 3000);
  },
};
