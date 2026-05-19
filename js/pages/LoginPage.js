/**
 * LoginPage — Página de inicio de sesión.
 * Validación en blur, mensajes de error accesibles.
 */
import { AuthService } from '../services/AuthService.js';

export function LoginPage() {
  const page = document.createElement('div');
  page.id = 'main-content';
  page.className = 'min-h-screen bg-surface flex items-center justify-center p-4 relative overflow-hidden';

  page.innerHTML = `
    <!-- Orbes decorativos -->
    <div class="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary/10 blur-[100px] pointer-events-none" aria-hidden="true"></div>
    <div class="absolute bottom-[-10%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-secondary/15 blur-[80px] pointer-events-none" aria-hidden="true"></div>

    <main class="w-full max-w-[440px] bg-surface-container-lowest rounded-xl shadow-modal overflow-hidden relative">
      <!-- Accent bar -->
      <div class="h-2 w-full bg-primary" aria-hidden="true"></div>

      <div class="p-8 md:p-10">
        <!-- Logo -->
        <div class="flex items-center gap-3 mb-8">
          <div class="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center">
            <span class="material-symbols-outlined text-primary" style="font-size:28px;font-variation-settings:'FILL' 1">school</span>
          </div>
          <div>
            <h1 class="font-headline-md text-on-surface">EduSphere</h1>
            <p class="font-label-sm text-on-surface-variant">Plataforma de aprendizaje</p>
          </div>
        </div>

        <h2 class="font-headline-md text-on-surface mb-1">Iniciar sesión</h2>
        <p class="font-body-md text-on-surface-variant mb-6">Bienvenido de nuevo. Ingresa tus datos para continuar.</p>

        <form id="login-form" novalidate class="flex flex-col gap-5">
          <!-- Email -->
          <div class="flex flex-col gap-1">
            <label for="login-email" class="font-label-md text-on-surface">
              Correo electrónico <span class="text-error" aria-hidden="true">*</span>
            </label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" style="font-size:20px">mail</span>
              <input
                id="login-email"
                name="email"
                type="email"
                autocomplete="email"
                required
                placeholder="tucorreo@ejemplo.com"
                class="input-glow w-full pl-10 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-secondary transition-colors"
                aria-required="true"
                aria-describedby="login-email-error"
              />
            </div>
            <p id="login-email-error" class="font-label-sm text-error hidden" role="alert" aria-live="assertive"></p>
          </div>

          <!-- Contraseña -->
          <div class="flex flex-col gap-1">
            <label for="login-password" class="font-label-md text-on-surface">
              Contraseña <span class="text-error" aria-hidden="true">*</span>
            </label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" style="font-size:20px">lock</span>
              <input
                id="login-password"
                name="password"
                type="password"
                autocomplete="current-password"
                required
                placeholder="Tu contraseña"
                class="input-glow w-full pl-10 pr-12 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-secondary transition-colors"
                aria-required="true"
                aria-describedby="login-password-error"
              />
              <button
                type="button"
                id="toggle-password"
                aria-label="Mostrar u ocultar contraseña"
                class="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <span class="material-symbols-outlined" style="font-size:20px" id="eye-icon">visibility_off</span>
              </button>
            </div>
            <p id="login-password-error" class="font-label-sm text-error hidden" role="alert" aria-live="assertive"></p>
          </div>

          <!-- Error general -->
          <p id="login-general-error" class="font-label-md text-error hidden text-center" role="alert" aria-live="assertive"></p>

          <!-- Submit -->
          <button
            type="submit"
            id="btn-login"
            class="cursor-pointer w-full flex items-center justify-center gap-2 bg-primary text-on-primary font-label-md py-3 px-4 rounded-lg shadow-sm hover:bg-primary-container active:scale-[0.98] transition-all duration-200 mt-1"
          >
            <span id="btn-login-text">Iniciar sesión</span>
            <span class="material-symbols-outlined" style="font-size:18px">arrow_forward</span>
          </button>
        </form>

        <!-- Divider -->
        <div class="flex items-center gap-3 my-6">
          <div class="flex-1 border-t border-outline-variant/50"></div>
          <span class="font-label-sm text-on-surface-variant">o</span>
          <div class="flex-1 border-t border-outline-variant/50"></div>
        </div>

        <p class="text-center font-body-md text-on-surface-variant">
          ¿No tienes cuenta?
          <a href="#/register" class="text-secondary hover:text-primary font-label-md transition-colors ml-1">Regístrate aquí</a>
        </p>
      </div>
    </main>
  `;

  const form         = page.querySelector('#login-form');
  const emailInput   = page.querySelector('#login-email');
  const passInput    = page.querySelector('#login-password');
  const eyeIcon      = page.querySelector('#eye-icon');
  const toggleBtn    = page.querySelector('#toggle-password');
  const btnLogin     = page.querySelector('#btn-login');
  const btnText      = page.querySelector('#btn-login-text');
  const generalError = page.querySelector('#login-general-error');

  const showFieldError = (inputEl, errorId, msg) => {
    const errEl = page.querySelector(`#${errorId}`);
    errEl.textContent = msg;
    errEl.classList.remove('hidden');
    inputEl.classList.add('border-error');
    inputEl.setAttribute('aria-invalid', 'true');
  };

  const clearFieldError = (inputEl, errorId) => {
    const errEl = page.querySelector(`#${errorId}`);
    errEl.textContent = '';
    errEl.classList.add('hidden');
    inputEl.classList.remove('border-error');
    inputEl.removeAttribute('aria-invalid');
  };

  // Validación en blur
  emailInput.addEventListener('blur', () => {
    if (!emailInput.value.trim()) showFieldError(emailInput, 'login-email-error', 'El correo es obligatorio.');
    else clearFieldError(emailInput, 'login-email-error');
  });

  passInput.addEventListener('blur', () => {
    if (!passInput.value) showFieldError(passInput, 'login-password-error', 'La contraseña es obligatoria.');
    else clearFieldError(passInput, 'login-password-error');
  });

  // Toggle password visibility
  toggleBtn.addEventListener('click', () => {
    const isHidden = passInput.type === 'password';
    passInput.type = isHidden ? 'text' : 'password';
    eyeIcon.textContent = isHidden ? 'visibility' : 'visibility_off';
  });

  // Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    generalError.classList.add('hidden');

    const email    = emailInput.value.trim();
    const password = passInput.value;
    let hasError   = false;

    if (!email) { showFieldError(emailInput, 'login-email-error', 'El correo es obligatorio.'); hasError = true; }
    if (!password) { showFieldError(passInput, 'login-password-error', 'La contraseña es obligatoria.'); hasError = true; }
    if (hasError) {
      page.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    btnLogin.disabled = true;
    btnText.textContent = 'Ingresando...';

    const result = AuthService.login({ email, password });

    if (!result.success) {
      generalError.textContent = result.error;
      generalError.classList.remove('hidden');
      btnLogin.disabled = false;
      btnText.textContent = 'Iniciar sesión';
      return;
    }

    window.location.hash = result.user.role === 'teacher' ? '/teacher' : '/catalog';
  });

  return page;
}
