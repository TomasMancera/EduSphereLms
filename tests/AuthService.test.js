import { AuthService }    from '../js/services/AuthService.js';
import { StorageService } from '../js/services/StorageService.js';

const validUser = {
  name:     'Ana García',
  email:    'ana@ejemplo.com',
  password: 'password123',
  role:     'student',
};

describe('AuthService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  // ── register ──────────────────────────────────────────────
  describe('register', () => {
    test('registra un usuario válido y retorna success', () => {
      const result = AuthService.register(validUser);
      expect(result.success).toBe(true);
      expect(result.user.email).toBe('ana@ejemplo.com');
      expect(result.user.role).toBe('student');
    });

    test('persiste el usuario en la lista de usuarios', () => {
      AuthService.register(validUser);
      const users = StorageService.get('edu_users');
      expect(users).toHaveLength(1);
      expect(users[0].email).toBe('ana@ejemplo.com');
    });

    test('establece la sesión tras el registro', () => {
      AuthService.register(validUser);
      expect(AuthService.isAuthenticated()).toBe(true);
    });

    test('no guarda la contraseña en el objeto de sesión', () => {
      const result = AuthService.register(validUser);
      expect(result.user.password).toBeUndefined();
    });

    test('rechaza email duplicado', () => {
      AuthService.register(validUser);
      const result = AuthService.register({ ...validUser, name: 'Otro' });
      expect(result.success).toBe(false);
      expect(result.error).toMatch(/correo/i);
    });

    test('rechaza email inválido', () => {
      const result = AuthService.register({ ...validUser, email: 'no-es-email' });
      expect(result.success).toBe(false);
      expect(result.error).toMatch(/v[áa]lido/i);
    });

    test('rechaza contraseña menor a 6 caracteres', () => {
      const result = AuthService.register({ ...validUser, password: '123' });
      expect(result.success).toBe(false);
      expect(result.error).toMatch(/6/);
    });

    test('rechaza nombre vacío', () => {
      const result = AuthService.register({ ...validUser, name: '' });
      expect(result.success).toBe(false);
      expect(result.error).toMatch(/nombre/i);
    });

    test('rechaza correo vacío', () => {
      const result = AuthService.register({ ...validUser, email: '' });
      expect(result.success).toBe(false);
      expect(result.error).toMatch(/correo/i);
    });

    test('es insensible a mayúsculas en el email para detectar duplicados', () => {
      AuthService.register(validUser);
      const result = AuthService.register({ ...validUser, email: 'ANA@EJEMPLO.COM' });
      expect(result.success).toBe(false);
    });
  });

  // ── login ─────────────────────────────────────────────────
  describe('login', () => {
    beforeEach(() => {
      AuthService.register(validUser);
      AuthService.logout();
    });

    test('inicia sesión con credenciales correctas', () => {
      const result = AuthService.login({ email: validUser.email, password: validUser.password });
      expect(result.success).toBe(true);
      expect(result.user.email).toBe('ana@ejemplo.com');
    });

    test('rechaza contraseña incorrecta', () => {
      const result = AuthService.login({ email: validUser.email, password: 'wrongpass' });
      expect(result.success).toBe(false);
      expect(result.error).toMatch(/incorrectos/i);
    });

    test('rechaza email inexistente', () => {
      const result = AuthService.login({ email: 'noexiste@test.com', password: '123456' });
      expect(result.success).toBe(false);
    });

    test('establece la sesión tras login exitoso', () => {
      AuthService.login({ email: validUser.email, password: validUser.password });
      expect(AuthService.isAuthenticated()).toBe(true);
    });

    test('rechaza campos vacíos', () => {
      const result = AuthService.login({ email: '', password: '' });
      expect(result.success).toBe(false);
    });
  });

  // ── logout ────────────────────────────────────────────────
  describe('logout', () => {
    test('elimina la sesión actual', () => {
      AuthService.register(validUser);
      expect(AuthService.isAuthenticated()).toBe(true);
      AuthService.logout();
      expect(AuthService.isAuthenticated()).toBe(false);
    });
  });

  // ── getCurrentUser ────────────────────────────────────────
  describe('getCurrentUser', () => {
    test('retorna el usuario en sesión', () => {
      AuthService.register(validUser);
      const user = AuthService.getCurrentUser();
      expect(user.name).toBe('Ana García');
      expect(user.role).toBe('student');
    });

    test('retorna null si no hay sesión', () => {
      expect(AuthService.getCurrentUser()).toBeNull();
    });
  });

  // ── isAuthenticated ───────────────────────────────────────
  describe('isAuthenticated', () => {
    test('retorna false sin sesión', () => {
      expect(AuthService.isAuthenticated()).toBe(false);
    });

    test('retorna true con sesión activa', () => {
      AuthService.register(validUser);
      expect(AuthService.isAuthenticated()).toBe(true);
    });
  });
});
