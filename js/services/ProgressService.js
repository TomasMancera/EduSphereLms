/**
 * ProgressService — Seguimiento del progreso del estudiante por curso.
 * Persiste automáticamente en localStorage tras cada cambio.
 */
import { StorageService } from './StorageService.js';
import { CourseService }  from './CourseService.js';

const PROGRESS_KEY = 'edu_progress';

const _key = (userId, courseId) => `${userId}_${courseId}`;

export const ProgressService = {
  /**
   * Inicializa el registro de progreso si no existe.
   * Llama a esta función al entrar a un curso por primera vez.
   */
  initProgress(userId, courseId) {
    const key  = _key(userId, courseId);
    const all  = StorageService.get(PROGRESS_KEY) || {};
    if (!all[key]) {
      all[key] = {
        completedModules: [],
        quizScore:        null,
        enrolledAt:       new Date().toISOString(),
        completedAt:      null,
      };
      StorageService.save(PROGRESS_KEY, all);
    }
    return all[key];
  },

  /** Retorna el objeto de progreso para userId + courseId, o null. */
  getProgress(userId, courseId) {
    const all = StorageService.get(PROGRESS_KEY) || {};
    return all[_key(userId, courseId)] || null;
  },

  /** Marca un módulo como completado. Idempotente. */
  markModuleComplete(userId, courseId, moduleId) {
    const all  = StorageService.get(PROGRESS_KEY) || {};
    const key  = _key(userId, courseId);
    const prog = all[key] || { completedModules: [], quizScore: null, enrolledAt: new Date().toISOString(), completedAt: null };

    const id = Number(moduleId);
    if (!prog.completedModules.includes(id)) {
      prog.completedModules.push(id);
    }

    const modules = CourseService.getModules(courseId);
    if (modules.length > 0 && prog.completedModules.length === modules.length) {
      prog.completedAt = new Date().toISOString();
    }

    all[key] = prog;
    StorageService.save(PROGRESS_KEY, all);
    return prog;
  },

  /** Retorna true si el módulo está marcado como completado. */
  isModuleComplete(userId, courseId, moduleId) {
    const prog = this.getProgress(userId, courseId);
    if (!prog) return false;
    return prog.completedModules.includes(Number(moduleId));
  },

  /**
   * Retorna el porcentaje de avance (0–100).
   * Retorna 0 si no hay módulos o no hay progreso.
   */
  getPercentage(userId, courseId) {
    const prog    = this.getProgress(userId, courseId);
    const modules = CourseService.getModules(courseId);
    if (!prog || modules.length === 0) return 0;
    return Math.round((prog.completedModules.length / modules.length) * 100);
  },

  /** Retorna true si todos los módulos están completados. */
  isCourseCompleted(userId, courseId) {
    return this.getPercentage(userId, courseId) === 100;
  },

  /** Guarda el score del quiz para el curso. */
  saveQuizScore(userId, courseId, score) {
    const all  = StorageService.get(PROGRESS_KEY) || {};
    const key  = _key(userId, courseId);
    const prog = all[key] || { completedModules: [], quizScore: null, enrolledAt: new Date().toISOString(), completedAt: null };
    prog.quizScore = score;
    all[key] = prog;
    StorageService.save(PROGRESS_KEY, all);
  },
};
