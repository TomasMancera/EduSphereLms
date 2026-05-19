/**
 * Router — Hash-based SPA router
 * Soporta rutas con parámetros (/course/:id) y guard de autenticación.
 */
export class Router {
  constructor() {
    this._routes = new Map();
    this._authGuard = null;
    this._container = null;

    window.addEventListener('hashchange', () => this._handleRoute());
    window.addEventListener('load', () => this._handleRoute());
  }

  /** Registra una ruta. handler recibe (params) y debe retornar un nodo DOM. */
  register(path, handler) {
    this._routes.set(path, handler);
    return this;
  }

  /** Función que retorna true si el usuario está autenticado. */
  setAuthGuard(guardFn) {
    this._authGuard = guardFn;
    return this;
  }

  /** Rutas que requieren autenticación. */
  setProtectedRoutes(routes) {
    this._protectedRoutes = routes;
    return this;
  }

  /** Elemento del DOM donde se montarán las páginas. */
  setContainer(el) {
    this._container = el;
    return this;
  }

  /** Navega programáticamente a una ruta. */
  navigate(path) {
    window.location.hash = path;
  }

  _getCurrentPath() {
    const hash = window.location.hash.slice(1) || '/';
    return hash.split('?')[0];
  }

  _matchRoute(currentPath) {
    for (const [pattern, handler] of this._routes) {
      const params = this._matchPattern(pattern, currentPath);
      if (params !== null) return { handler, params };
    }
    return null;
  }

  _matchPattern(pattern, path) {
    const patternParts = pattern.split('/');
    const pathParts = path.split('/');

    if (patternParts.length !== pathParts.length) return null;

    const params = {};
    for (let i = 0; i < patternParts.length; i++) {
      if (patternParts[i].startsWith(':')) {
        params[patternParts[i].slice(1)] = decodeURIComponent(pathParts[i]);
      } else if (patternParts[i] !== pathParts[i]) {
        return null;
      }
    }
    return params;
  }

  _isProtected(path) {
    if (!this._protectedRoutes) return false;
    return this._protectedRoutes.some(p => this._matchPattern(p, path) !== null);
  }

  async _handleRoute() {
    const path = this._getCurrentPath();

    if (this._isProtected(path) && this._authGuard && !this._authGuard()) {
      this.navigate('/login');
      return;
    }

    const match = this._matchRoute(path);
    if (!match) {
      this.navigate('/login');
      return;
    }

    if (!this._container) return;

    const content = await match.handler(match.params);
    this._container.innerHTML = '';
    if (content) this._container.appendChild(content);

    // Mueve el foco al contenido principal (accesibilidad)
    const main = document.getElementById('main-content');
    if (main) {
      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: false });
    }
  }
}
