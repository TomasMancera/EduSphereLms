import { CourseService } from '../js/services/CourseService.js';

describe('CourseService', () => {
  // ── getAll ────────────────────────────────────────────────
  describe('getAll', () => {
    test('retorna un array con los 3 cursos mock', () => {
      const courses = CourseService.getAll();
      expect(Array.isArray(courses)).toBe(true);
      expect(courses.length).toBe(3);
    });

    test('cada curso tiene id, title, description, category, modules y quiz', () => {
      CourseService.getAll().forEach(course => {
        expect(course).toHaveProperty('id');
        expect(course).toHaveProperty('title');
        expect(course).toHaveProperty('description');
        expect(course).toHaveProperty('category');
        expect(course).toHaveProperty('modules');
        expect(course).toHaveProperty('quiz');
      });
    });
  });

  // ── getById ───────────────────────────────────────────────
  describe('getById', () => {
    test('retorna el curso correcto por id numérico', () => {
      const course = CourseService.getById(1);
      expect(course).not.toBeNull();
      expect(course.id).toBe(1);
    });

    test('acepta id como string numérico', () => {
      const course = CourseService.getById('2');
      expect(course).not.toBeNull();
      expect(course.id).toBe(2);
    });

    test('retorna null para id inexistente', () => {
      expect(CourseService.getById(999)).toBeNull();
    });

    test('retorna null para id no numérico', () => {
      expect(CourseService.getById('abc')).toBeNull();
    });
  });

  // ── getModules ────────────────────────────────────────────
  describe('getModules', () => {
    test('retorna los módulos de un curso existente', () => {
      const modules = CourseService.getModules(1);
      expect(Array.isArray(modules)).toBe(true);
      expect(modules.length).toBeGreaterThan(0);
    });

    test('cada módulo tiene id, title, duration y content', () => {
      CourseService.getModules(1).forEach(mod => {
        expect(mod).toHaveProperty('id');
        expect(mod).toHaveProperty('title');
        expect(mod).toHaveProperty('duration');
        expect(mod).toHaveProperty('content');
      });
    });

    test('retorna array vacío para curso inexistente', () => {
      expect(CourseService.getModules(999)).toEqual([]);
    });
  });

  // ── getQuiz ───────────────────────────────────────────────
  describe('getQuiz', () => {
    test('retorna las preguntas del quiz de un curso', () => {
      const quiz = CourseService.getQuiz(1);
      expect(Array.isArray(quiz)).toBe(true);
      expect(quiz.length).toBe(5);
    });

    test('cada pregunta tiene question, options y correct', () => {
      CourseService.getQuiz(1).forEach(q => {
        expect(q).toHaveProperty('question');
        expect(q).toHaveProperty('options');
        expect(q).toHaveProperty('correct');
        expect(q.options).toHaveLength(4);
      });
    });

    test('retorna array vacío para curso inexistente', () => {
      expect(CourseService.getQuiz(999)).toEqual([]);
    });
  });

  // ── filterByCategory ──────────────────────────────────────
  describe('filterByCategory', () => {
    test('retorna todos los cursos para categoría "Todos"', () => {
      expect(CourseService.filterByCategory('Todos').length).toBe(3);
    });

    test('retorna todos los cursos para categoría vacía', () => {
      expect(CourseService.filterByCategory('').length).toBe(3);
    });

    test('filtra correctamente por categoría "Diseño"', () => {
      const result = CourseService.filterByCategory('Diseño');
      expect(result.length).toBeGreaterThan(0);
      result.forEach(c => expect(c.category).toBe('Diseño'));
    });

    test('filtra correctamente por categoría "Desarrollo"', () => {
      const result = CourseService.filterByCategory('Desarrollo');
      expect(result.length).toBeGreaterThan(0);
      result.forEach(c => expect(c.category).toBe('Desarrollo'));
    });

    test('es insensible a mayúsculas', () => {
      const lower = CourseService.filterByCategory('diseño');
      const upper = CourseService.filterByCategory('DISEÑO');
      expect(lower.length).toBe(upper.length);
    });

    test('retorna array vacío para categoría inexistente', () => {
      expect(CourseService.filterByCategory('Marketing')).toEqual([]);
    });
  });

  // ── search ────────────────────────────────────────────────
  describe('search', () => {
    test('retorna todos los cursos para query vacío', () => {
      expect(CourseService.search('').length).toBe(3);
    });

    test('retorna todos los cursos para query undefined', () => {
      expect(CourseService.search(undefined).length).toBe(3);
    });

    test('encuentra curso por título parcial', () => {
      const result = CourseService.search('JavaScript');
      expect(result.length).toBeGreaterThan(0);
      expect(result[0].title).toContain('JavaScript');
    });

    test('encuentra curso por nombre de instructor', () => {
      const result = CourseService.search('Rodríguez');
      expect(result.length).toBeGreaterThan(0);
    });

    test('es insensible a mayúsculas', () => {
      const upper = CourseService.search('HTML');
      const lower = CourseService.search('html');
      expect(upper.length).toBe(lower.length);
    });

    test('retorna array vacío para query sin coincidencias', () => {
      expect(CourseService.search('xyzwqabc123nada')).toEqual([]);
    });
  });

  // ── getCategories ─────────────────────────────────────────
  describe('getCategories', () => {
    test('incluye "Todos" como primera categoría', () => {
      const cats = CourseService.getCategories();
      expect(cats[0]).toBe('Todos');
    });

    test('no tiene categorías duplicadas', () => {
      const cats = CourseService.getCategories().slice(1);
      expect(new Set(cats).size).toBe(cats.length);
    });
  });
});
