import { ProgressService } from '../js/services/ProgressService.js';
import { StorageService }  from '../js/services/StorageService.js';

const USER_ID   = 'user_test_01';
const COURSE_ID = 1;

describe('ProgressService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  // ── initProgress ──────────────────────────────────────────
  describe('initProgress', () => {
    test('crea un registro de progreso nuevo', () => {
      const prog = ProgressService.initProgress(USER_ID, COURSE_ID);
      expect(prog.completedModules).toEqual([]);
      expect(prog.quizScore).toBeNull();
      expect(prog.enrolledAt).toBeTruthy();
    });

    test('no sobreescribe un progreso existente', () => {
      ProgressService.initProgress(USER_ID, COURSE_ID);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 1);
      ProgressService.initProgress(USER_ID, COURSE_ID);
      const prog = ProgressService.getProgress(USER_ID, COURSE_ID);
      expect(prog.completedModules).toContain(1);
    });
  });

  // ── getProgress ───────────────────────────────────────────
  describe('getProgress', () => {
    test('retorna null si no hay progreso inicializado', () => {
      expect(ProgressService.getProgress(USER_ID, COURSE_ID)).toBeNull();
    });

    test('retorna el progreso tras inicializarlo', () => {
      ProgressService.initProgress(USER_ID, COURSE_ID);
      const prog = ProgressService.getProgress(USER_ID, COURSE_ID);
      expect(prog).not.toBeNull();
      expect(prog.completedModules).toEqual([]);
    });
  });

  // ── markModuleComplete ────────────────────────────────────
  describe('markModuleComplete', () => {
    beforeEach(() => {
      ProgressService.initProgress(USER_ID, COURSE_ID);
    });

    test('marca un módulo como completado', () => {
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 1);
      expect(ProgressService.isModuleComplete(USER_ID, COURSE_ID, 1)).toBe(true);
    });

    test('es idempotente: marcar dos veces no duplica', () => {
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 1);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 1);
      const prog = ProgressService.getProgress(USER_ID, COURSE_ID);
      expect(prog.completedModules.filter(id => id === 1)).toHaveLength(1);
    });

    test('persiste en localStorage', () => {
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 2);
      const raw = StorageService.get('edu_progress');
      expect(raw[`${USER_ID}_${COURSE_ID}`].completedModules).toContain(2);
    });

    test('acepta moduleId como string numérico', () => {
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, '3');
      expect(ProgressService.isModuleComplete(USER_ID, COURSE_ID, 3)).toBe(true);
    });
  });

  // ── isModuleComplete ──────────────────────────────────────
  describe('isModuleComplete', () => {
    test('retorna false si el módulo no está completado', () => {
      ProgressService.initProgress(USER_ID, COURSE_ID);
      expect(ProgressService.isModuleComplete(USER_ID, COURSE_ID, 1)).toBe(false);
    });

    test('retorna false si no hay progreso', () => {
      expect(ProgressService.isModuleComplete(USER_ID, COURSE_ID, 1)).toBe(false);
    });
  });

  // ── getPercentage ─────────────────────────────────────────
  describe('getPercentage', () => {
    test('retorna 0 sin progreso inicializado', () => {
      expect(ProgressService.getPercentage(USER_ID, COURSE_ID)).toBe(0);
    });

    test('retorna 0 con 0 módulos completados', () => {
      ProgressService.initProgress(USER_ID, COURSE_ID);
      expect(ProgressService.getPercentage(USER_ID, COURSE_ID)).toBe(0);
    });

    test('retorna 100 cuando todos los módulos están completados', () => {
      ProgressService.initProgress(USER_ID, COURSE_ID);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 1);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 2);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 3);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 4);
      expect(ProgressService.getPercentage(USER_ID, COURSE_ID)).toBe(100);
    });

    test('retorna porcentaje parcial correcto', () => {
      ProgressService.initProgress(USER_ID, COURSE_ID);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 1);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 2);
      const pct = ProgressService.getPercentage(USER_ID, COURSE_ID);
      expect(pct).toBeGreaterThan(0);
      expect(pct).toBeLessThan(100);
    });
  });

  // ── isCourseCompleted ─────────────────────────────────────
  describe('isCourseCompleted', () => {
    test('retorna false con progreso parcial', () => {
      ProgressService.initProgress(USER_ID, COURSE_ID);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 1);
      expect(ProgressService.isCourseCompleted(USER_ID, COURSE_ID)).toBe(false);
    });

    test('retorna true al completar todos los módulos del curso 1', () => {
      ProgressService.initProgress(USER_ID, COURSE_ID);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 1);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 2);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 3);
      ProgressService.markModuleComplete(USER_ID, COURSE_ID, 4);
      expect(ProgressService.isCourseCompleted(USER_ID, COURSE_ID)).toBe(true);
    });
  });

  // ── saveQuizScore ─────────────────────────────────────────
  describe('saveQuizScore', () => {
    test('guarda el score del quiz', () => {
      ProgressService.initProgress(USER_ID, COURSE_ID);
      ProgressService.saveQuizScore(USER_ID, COURSE_ID, 80);
      const prog = ProgressService.getProgress(USER_ID, COURSE_ID);
      expect(prog.quizScore).toBe(80);
    });
  });

  // ── aislamiento entre usuarios ────────────────────────────
  describe('aislamiento entre usuarios', () => {
    test('el progreso de un usuario no afecta al de otro', () => {
      ProgressService.initProgress('user_A', COURSE_ID);
      ProgressService.initProgress('user_B', COURSE_ID);
      ProgressService.markModuleComplete('user_A', COURSE_ID, 1);
      expect(ProgressService.isModuleComplete('user_B', COURSE_ID, 1)).toBe(false);
    });
  });
});
