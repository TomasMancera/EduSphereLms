/**
 * app.js — Punto de entrada de la SPA EduSphere LMS
 * Inicializa el router y registra todas las rutas.
 */
import { Router } from './router.js';
import { AuthService } from './services/AuthService.js';
import { LoginPage }    from './pages/LoginPage.js';
import { RegisterPage } from './pages/RegisterPage.js';
import { CatalogPage }  from './pages/CatalogPage.js';
import { CoursePage }   from './pages/CoursePage.js';
import { EvaluationPage }  from './pages/EvaluationPage.js';
import { CertificatePage } from './pages/CertificatePage.js';
import { TeacherPanel }    from './pages/TeacherPanel.js';

const router = new Router();
const container = document.getElementById('app');

router
  .setContainer(container)
  .setAuthGuard(() => AuthService.isAuthenticated())
  .setProtectedRoutes([
    '/catalog',
    '/course/:id',
    '/evaluation/:courseId',
    '/certificate/:courseId',
    '/teacher',
  ])
  .register('/login',                  () => LoginPage())
  .register('/register',               () => RegisterPage())
  .register('/catalog',                () => CatalogPage())
  .register('/course/:id',             (p) => CoursePage(p))
  .register('/evaluation/:courseId',   (p) => EvaluationPage(p))
  .register('/certificate/:courseId',  (p) => CertificatePage(p))
  .register('/teacher',                () => TeacherPanel());
