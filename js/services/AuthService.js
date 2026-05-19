/**
 * AuthService — Registro, login, logout y sesión de usuario.
 * Persiste en localStorage a través de StorageService.
 */
import { StorageService } from './StorageService.js';

const KEYS = {
  USERS:        'edu_users',
  CURRENT_USER: 'edu_user',
};

export const AuthService = {
  /**
   * Registra un nuevo usuario.
   * @returns {{ success: boolean, error?: string, user?: object }}
   */
  register({ name, email, password, role }) {
    if (!name || !name.trim())            return { success: false, error: 'El nombre es obligatorio.' };
    if (!email || !email.trim())          return { success: false, error: 'El correo es obligatorio.' };
    if (!this._isValidEmail(email))       return { success: false, error: 'El correo no es válido.' };
    if (!password || password.length < 6) return { success: false, error: 'La contraseña debe tener al menos 6 caracteres.' };
    if (!role)                            return { success: false, error: 'El rol es obligatorio.' };

    const users = StorageService.get(KEYS.USERS) || [];
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { success: false, error: 'Ya existe una cuenta con ese correo.' };

    const user = {
      id:       this._generateId(),
      name:     name.trim(),
      email:    email.toLowerCase().trim(),
      password,
      role,
    };

    users.push(user);
    StorageService.save(KEYS.USERS, users);

    const sessionUser = { id: user.id, name: user.name, email: user.email, role: user.role };
    StorageService.save(KEYS.CURRENT_USER, sessionUser);

    return { success: true, user: sessionUser };
  },

  /**
   * Inicia sesión con email y contraseña.
   * @returns {{ success: boolean, error?: string, user?: object }}
   */
  login({ email, password }) {
    if (!email || !password) return { success: false, error: 'Completa todos los campos.' };

    const users = StorageService.get(KEYS.USERS) || [];
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password
    );

    if (!user) return { success: false, error: 'Correo o contraseña incorrectos.' };

    const sessionUser = { id: user.id, name: user.name, email: user.email, role: user.role };
    StorageService.save(KEYS.CURRENT_USER, sessionUser);

    return { success: true, user: sessionUser };
  },

  /** Cierra la sesión actual. */
  logout() {
    StorageService.remove(KEYS.CURRENT_USER);
  },

  /** Retorna el usuario en sesión o null. */
  getCurrentUser() {
    return StorageService.get(KEYS.CURRENT_USER);
  },

  /** Retorna true si hay un usuario autenticado. */
  isAuthenticated() {
    return this.getCurrentUser() !== null;
  },

  _isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  _generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  },
};
