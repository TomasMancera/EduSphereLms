import { StorageService } from '../js/services/StorageService.js';

describe('StorageService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('save y get', () => {
    test('guarda y recupera un string', () => {
      StorageService.save('test_key', 'hello');
      expect(StorageService.get('test_key')).toBe('hello');
    });

    test('guarda y recupera un objeto', () => {
      const obj = { name: 'Ana', role: 'student' };
      StorageService.save('test_obj', obj);
      expect(StorageService.get('test_obj')).toEqual(obj);
    });

    test('guarda y recupera un array', () => {
      const arr = [1, 2, 3];
      StorageService.save('test_arr', arr);
      expect(StorageService.get('test_arr')).toEqual(arr);
    });

    test('guarda y recupera un número', () => {
      StorageService.save('test_num', 42);
      expect(StorageService.get('test_num')).toBe(42);
    });

    test('guarda y recupera un booleano', () => {
      StorageService.save('test_bool', true);
      expect(StorageService.get('test_bool')).toBe(true);
    });
  });

  describe('get con clave inexistente', () => {
    test('retorna null si la clave no existe', () => {
      expect(StorageService.get('no_existe')).toBeNull();
    });
  });

  describe('remove', () => {
    test('elimina una clave existente', () => {
      StorageService.save('to_remove', 'value');
      StorageService.remove('to_remove');
      expect(StorageService.get('to_remove')).toBeNull();
    });

    test('no lanza error al eliminar una clave inexistente', () => {
      expect(() => StorageService.remove('fantasma')).not.toThrow();
    });
  });

  describe('clear', () => {
    test('elimina todas las claves del storage', () => {
      StorageService.save('a', 1);
      StorageService.save('b', 2);
      StorageService.save('c', 3);
      StorageService.clear();
      expect(StorageService.get('a')).toBeNull();
      expect(StorageService.get('b')).toBeNull();
      expect(StorageService.get('c')).toBeNull();
    });
  });

  describe('sobreescritura', () => {
    test('sobreescribe el valor si la clave ya existe', () => {
      StorageService.save('key', 'original');
      StorageService.save('key', 'updated');
      expect(StorageService.get('key')).toBe('updated');
    });
  });
});
