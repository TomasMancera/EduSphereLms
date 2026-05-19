/**
 * CourseService — Consulta y filtrado de cursos mock.
 * Opera sobre los datos estáticos de courses.js.
 */
import { COURSES } from '../data/courses.js';

export const CourseService = {
  /** Retorna todos los cursos disponibles. */
  getAll() {
    return COURSES;
  },

  /** Retorna un curso por su id, o null si no existe. */
  getById(id) {
    return COURSES.find(c => c.id === Number(id)) || null;
  },

  /** Retorna los módulos de un curso, o [] si no existe. */
  getModules(courseId) {
    const course = this.getById(courseId);
    return course ? course.modules : [];
  },

  /** Retorna el quiz de un curso, o [] si no existe. */
  getQuiz(courseId) {
    const course = this.getById(courseId);
    return course ? course.quiz : [];
  },

  /**
   * Filtra cursos por categoría (insensible a mayúsculas).
   * Categoría 'Todos' retorna todos los cursos.
   */
  filterByCategory(category) {
    if (!category || category.toLowerCase() === 'todos') return COURSES;
    return COURSES.filter(c => c.category.toLowerCase() === category.toLowerCase());
  },

  /**
   * Busca cursos por título, descripción o instructor (insensible a mayúsculas).
   */
  search(query) {
    if (!query || !query.trim()) return COURSES;
    const q = query.toLowerCase().trim();
    return COURSES.filter(
      c =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q)
    );
  },

  /** Retorna las categorías únicas de los cursos, encabezadas por 'Todos'. */
  getCategories() {
    const cats = COURSES.map(c => c.category);
    return ['Todos', ...new Set(cats)];
  },
};
