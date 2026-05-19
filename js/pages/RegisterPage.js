/**
 * RegisterPage — Registro de usuario con selector de rol.
 * Validación en blur, mensajes de error accesibles.
 */
import { AuthService } from '../services/AuthService.js';

export function RegisterPage() {
  const page = document.createElement('div');
  page.id = 'main-content';
  page.className = 'min-h-screen bg-surface flex items-center justify-center p-4';

  page.innerHTML = `
    <div class="w-full max-w-[1000px] flex flex-col md:flex-row bg-surface-container-lowest rounded-xl shadow-modal overflow-hidden">

      <!-- Panel izquierdo (solo desktop) -->
      <aside class="hidden md:flex flex-col justify-between bg-primary p-10 w-[420px] flex-shrink-0" aria-hidden="true">
        <div>
          <div class="flex items-center gap-3 mb-10">
            <div class="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <span class="material-symbols-outlined text-on-primary" style="font-size:24px;font-variation-settings:'FILL' 1">school</span>
            </div>
            <span class="font-headline-md text-on-primary">EduSphere</span>
          </div>
          <h2 class="font-headline-lg text-on-primary mb-4">Aprende a tu ritmo,<br/>avanza con confianza.</h2>
          <p class="font-body-md text-on-primary/80">Accede a cursos diseñados para guiarte paso a paso, sin importar tu experiencia previa.</p>
        </div>
        <!-- Testimonial -->
        <div class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5">
          <p class="font-body-md text-on-primary/90 italic mb-3">"La plataforma me ayudó a completar mi primer curso de programación de forma sencilla."</p>
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center">
              <span class="font-label-sm text-on-secondary-container">MR</span>
            </div>
            <div>
              <p class="font-label-md text-on-primary">María R.</p>
              <p class="font-label-sm text-on-primary/70">Estudiante universitaria</p>
            </div>
          </div>
        </div>
      </aside>

      <!-- Formulario -->
      <main class="flex-1 p-8 md:p-10">
        <!-- Logo mobile -->
        <div class="flex items-center gap-2 mb-6 md:hidden">
          <div class="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
            <span class="material-symbols-outlined text-on-primary" style="font-size:20px;font-variation-settings:'FILL' 1">school</span>
          </div>
          <span class="font-headline-md text-primary">EduSphere</span>
        </div>

        <h1 class="font-headline-md text-on-surface mb-1">Crear cuenta</h1>
        <p class="font-body-md text-on-surface-variant mb-6">Completa el formulario para comenzar tu aprendizaje.</p>

        <form id="register-form" novalidate class="flex flex-col gap-5">

          <!-- Nombre -->
          <div class="flex flex-col gap-1">
            <label for="reg-name" class="font-label-md text-on-surface">
              Nombre completo <span class="text-error" aria-hidden="true">*</span>
            </label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" style="font-size:20px">person</span>
              <input id="reg-name" name="name" type="text" autocomplete="name" required
                placeholder="Tu nombre"
                class="input-glow w-full pl-10 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-secondary transition-colors min-h-[44px]"
                aria-required="true" aria-describedby="reg-name-error" />
            </div>
            <p id="reg-name-error" class="font-label-sm text-error hidden" role="alert" aria-live="assertive"></p>
          </div>

          <!-- Email -->
          <div class="flex flex-col gap-1">
            <label for="reg-email" class="font-label-md text-on-surface">
              Correo electrónico <span class="text-error" aria-hidden="true">*</span>
            </label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" style="font-size:20px">mail</span>
              <input id="reg-email" name="email" type="email" autocomplete="email" required
                placeholder="tucorreo@ejemplo.com"
                class="input-glow w-full pl-10 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-secondary transition-colors min-h-[44px]"
                aria-required="true" aria-describedby="reg-email-error" />
            </div>
            <p id="reg-email-error" class="font-label-sm text-error hidden" role="alert" aria-live="assertive"></p>
          </div>

          <!-- Contraseña -->
          <div class="flex flex-col gap-1">
            <label for="reg-password" class="font-label-md text-on-surface">
              Contraseña <span class="text-error" aria-hidden="true">*</span>
            </label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" style="font-size:20px">lock</span>
              <input id="reg-password" name="password" type="password" autocomplete="new-password" required
                placeholder="Mínimo 6 caracteres"
                class="input-glow w-full pl-10 pr-12 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-secondary transition-colors min-h-[44px]"
                aria-required="true" aria-describedby="reg-password-error reg-password-hint" />
              <button type="button" id="reg-toggle-pass" aria-label="Mostrar u ocultar contraseña"
                class="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors">
                <span class="material-symbols-outlined" style="font-size:20px" id="reg-eye-icon">visibility_off</span>
              </button>
            </div>
            <p id="reg-password-hint" class="font-label-sm text-on-surface-variant">Mínimo 6 caracteres.</p>
            <p id="reg-password-error" class="font-label-sm text-error hidden" role="alert" aria-live="assertive"></p>
          </div>

          <!-- Rol -->
          <fieldset class="flex flex-col gap-2">
            <legend class="font-label-md text-on-surface mb-1">
              Soy <span class="text-error" aria-hidden="true">*</span>
            </legend>
            <div class="flex gap-3 flex-wrap">
              <label class="flex items-center gap-2 cursor-pointer min-h-[44px] px-4 py-2 border border-outline-variant rounded-lg hover:border-secondary transition-colors has-[:checked]:border-primary has-[:checked]:bg-surface-container-low">
                <input type="radio" name="role" value="student" class="accent-primary w-4 h-4" required />
                <span class="material-symbols-outlined text-on-surface-variant" style="font-size:18px">person</span>
                <span class="font-label-md text-on-surface">Estudiante</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer min-h-[44px] px-4 py-2 border border-outline-variant rounded-lg hover:border-secondary transition-colors has-[:checked]:border-primary has-[:checked]:bg-surface-container-low">
                <input type="radio" name="role" value="teacher" class="accent-primary w-4 h-4" />
                <span class="material-symbols-outlined text-on-surface-variant" style="font-size:18px">school</span>
                <span class="font-label-md text-on-surface">Docente</span>
              </label>
            </div>
            <p id="reg-role-error" class="font-label-sm text-error hidden" role="alert" aria-live="assertive"></p>
          </fieldset>

          <!-- Términos -->
          <label class="flex items-start gap-3 cursor-pointer">
            <input id="reg-terms" type="checkbox" class="mt-1 w-4 h-4 accent-primary flex-shrink-0" aria-describedby="reg-terms-error" />
            <span class="font-label-md text-on-surface-variant">
              Acepto los <a href="#" class="text-secondary hover:text-primary transition-colors">Términos de uso</a>
              y la <a href="#" class="text-secondary hover:text-primary transition-colors">Política de privacidad</a>
            </span>
          </label>
          <p id="reg-terms-error" class="font-label-sm text-error hidden" role="alert" aria-live="assertive"></p>

          <!-- Error general -->
          <p id="reg-general-error" class="font-label-md text-error hidden text-center" role="alert" aria-live="assertive"></p>

          <!-- Submit -->
          <button type="submit" id="btn-register"
            class="cursor-pointer w-full flex items-center justify-center gap-2 bg-primary text-on-primary font-label-md py-3 px-4 rounded-lg shadow-sm hover:bg-primary-container active:scale-[0.98] transition-all duration-200 min-h-[44px]">
            <span id="btn-register-text">Crear cuenta</span>
            <span class="material-symbols-outlined" style="font-size:18px">person_add</span>
          </button>
        </form>

        <p class="text-center font-body-md text-on-surface-variant mt-6">
          ¿Ya tienes cuenta?
          <a href="#/login" class="text-secondary hover:text-primary font-label-md transition-colors ml-1">Inicia sesión</a>
        </p>
      </main>
    </div>
  `;

  // ── Helpers ──────────────────────────────────────────────
  const showErr = (id, msg) => {
    const el = page.querySelector(`#${id}`);
    el.textContent = msg;
    el.classList.remove('hidden');
  };
  const clearErr = (id) => {
    const el = page.querySelector(`#${id}`);
    el.textContent = '';
    el.classList.add('hidden');
  };
  const markInvalid = (input, errorId, msg) => {
    showErr(errorId, msg);
    input.classList.add('border-error');
    input.setAttribute('aria-invalid', 'true');
  };
  const markValid = (input, errorId) => {
    clearErr(errorId);
    input.classList.remove('border-error');
    input.removeAttribute('aria-invalid');
  };

  // ── Blur validations ──────────────────────────────────────
  const nameInput = page.querySelector('#reg-name');
  const emailInput = page.querySelector('#reg-email');
  const passInput  = page.querySelector('#reg-password');

  nameInput.addEventListener('blur', () => {
    nameInput.value.trim()
      ? markValid(nameInput, 'reg-name-error')
      : markInvalid(nameInput, 'reg-name-error', 'El nombre es obligatorio.');
  });

  emailInput.addEventListener('blur', () => {
    if (!emailInput.value.trim()) markInvalid(emailInput, 'reg-email-error', 'El correo es obligatorio.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) markInvalid(emailInput, 'reg-email-error', 'El correo no tiene un formato válido.');
    else markValid(emailInput, 'reg-email-error');
  });

  passInput.addEventListener('blur', () => {
    passInput.value.length >= 6
      ? markValid(passInput, 'reg-password-error')
      : markInvalid(passInput, 'reg-password-error', 'La contraseña debe tener al menos 6 caracteres.');
  });

  // Toggle password
  page.querySelector('#reg-toggle-pass').addEventListener('click', () => {
    const hidden = passInput.type === 'password';
    passInput.type = hidden ? 'text' : 'password';
    page.querySelector('#reg-eye-icon').textContent = hidden ? 'visibility' : 'visibility_off';
  });

  // ── Submit ────────────────────────────────────────────────
  page.querySelector('#register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    clearErr('reg-general-error');

    const name     = nameInput.value.trim();
    const email    = emailInput.value.trim();
    const password = passInput.value;
    const role     = page.querySelector('input[name="role"]:checked')?.value;
    const terms    = page.querySelector('#reg-terms').checked;
    let hasError   = false;

    if (!name)             { markInvalid(nameInput, 'reg-name-error', 'El nombre es obligatorio.'); hasError = true; }
    if (!email)            { markInvalid(emailInput, 'reg-email-error', 'El correo es obligatorio.'); hasError = true; }
    if (password.length < 6) { markInvalid(passInput, 'reg-password-error', 'La contraseña debe tener al menos 6 caracteres.'); hasError = true; }
    if (!role)             { showErr('reg-role-error', 'Selecciona si eres Estudiante o Docente.'); hasError = true; }
    if (!terms)            { showErr('reg-terms-error', 'Debes aceptar los términos para continuar.'); hasError = true; }

    if (hasError) {
      page.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    const btn = page.querySelector('#btn-register');
    btn.disabled = true;
    page.querySelector('#btn-register-text').textContent = 'Creando cuenta...';

    const result = AuthService.register({ name, email, password, role });

    if (!result.success) {
      showErr('reg-general-error', result.error);
      btn.disabled = false;
      page.querySelector('#btn-register-text').textContent = 'Crear cuenta';
      return;
    }

    window.location.hash = result.user.role === 'teacher' ? '/teacher' : '/catalog';
  });

  return page;
}
