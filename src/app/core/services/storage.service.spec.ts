import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { StorageService } from './storage.service';

describe('StorageService', () => {
  let service: StorageService;
  let localStorageMock: { [key: string]: string };

  beforeEach(() => {
    localStorageMock = {};

    spyOn(localStorage, 'getItem').and.callFake((key: string) => {
      return localStorageMock[key] || null;
    });

    spyOn(localStorage, 'setItem').and.callFake((key: string, value: string) => {
      localStorageMock[key] = value;
    });

    spyOn(localStorage, 'removeItem').and.callFake((key: string) => {
      delete localStorageMock[key];
    });

    spyOn(localStorage, 'clear').and.callFake(() => {
      localStorageMock = {};
    });

    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });
    service = TestBed.inject(StorageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getItem', () => {
    it('should return parsed item from localStorage', () => {
      const testData = { name: 'test', value: 123 };
      localStorageMock['testKey'] = JSON.stringify(testData);

      const result = service.getItem<typeof testData>('testKey');

      expect(result).toEqual(testData);
      expect(localStorage.getItem).toHaveBeenCalledWith('testKey');
    });

    it('should return null when item does not exist', () => {
      const result = service.getItem('nonExistent');

      expect(result).toBeNull();
    });

    it('should return null and log error when JSON parsing fails', () => {
      spyOn(console, 'error');
      localStorageMock['invalidJson'] = 'invalid{json}';

      const result = service.getItem('invalidJson');

      expect(result).toBeNull();
      expect(console.error).toHaveBeenCalled();
    });

    it('should handle localStorage errors gracefully', () => {
      spyOn(console, 'error');
      (localStorage.getItem as jasmine.Spy).and.throwError('Storage error');

      const result = service.getItem('testKey');

      expect(result).toBeNull();
      expect(console.error).toHaveBeenCalled();
    });
  });

  describe('setItem', () => {
    it('should store stringified item in localStorage', () => {
      const testData = { name: 'test', value: 456 };

      service.setItem('testKey', testData);

      expect(localStorage.setItem).toHaveBeenCalledWith('testKey', JSON.stringify(testData));
      expect(localStorageMock['testKey']).toBe(JSON.stringify(testData));
    });

    it('should handle localStorage errors gracefully', () => {
      spyOn(console, 'error');
      (localStorage.setItem as jasmine.Spy).and.throwError('Storage full');

      service.setItem('testKey', { data: 'test' });

      expect(console.error).toHaveBeenCalled();
    });
  });

  describe('removeItem', () => {
    it('should remove item from localStorage', () => {
      localStorageMock['testKey'] = 'value';

      service.removeItem('testKey');

      expect(localStorage.removeItem).toHaveBeenCalledWith('testKey');
      expect(localStorageMock['testKey']).toBeUndefined();
    });

    it('should handle localStorage errors gracefully', () => {
      spyOn(console, 'error');
      (localStorage.removeItem as jasmine.Spy).and.throwError('Remove error');

      service.removeItem('testKey');

      expect(console.error).toHaveBeenCalled();
    });
  });

  describe('clear', () => {
    it('should clear all items from localStorage', () => {
      localStorageMock['key1'] = 'value1';
      localStorageMock['key2'] = 'value2';

      service.clear();

      expect(localStorage.clear).toHaveBeenCalled();
      expect(Object.keys(localStorageMock).length).toBe(0);
    });

    it('should handle localStorage errors gracefully', () => {
      spyOn(console, 'error');
      (localStorage.clear as jasmine.Spy).and.throwError('Clear error');

      service.clear();

      expect(console.error).toHaveBeenCalled();
    });
  });
});
