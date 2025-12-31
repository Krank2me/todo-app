import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Todo, TodoFilter } from '../../shared/models';
import { StorageService } from './storage.service';
import { TodoService } from './todo.service';

describe('TodoService', () => {
  let service: TodoService;
  let storageService: jasmine.SpyObj<StorageService>;

  const mockTodos: Todo[] = [
    {
      id: '1',
      title: 'Test Todo 1',
      completed: false,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    },
    {
      id: '2',
      title: 'Test Todo 2',
      completed: true,
      createdAt: new Date('2024-01-02'),
      updatedAt: new Date('2024-01-02'),
    },
  ];

  beforeEach(() => {
    const storageServiceSpy = jasmine.createSpyObj('StorageService', [
      'getItem',
      'setItem',
      'removeItem',
    ]);

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        TodoService,
        { provide: StorageService, useValue: storageServiceSpy },
      ],
    });

    storageService = TestBed.inject(StorageService) as jasmine.SpyObj<StorageService>;
    storageService.getItem.and.returnValue(null);
    service = TestBed.inject(TodoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('initialization', () => {
    it('should load todos from storage on init', () => {
      const storageServiceSpy = jasmine.createSpyObj('StorageService', [
        'getItem',
        'setItem',
        'removeItem',
      ]);
      storageServiceSpy.getItem.and.returnValue(mockTodos);

      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          provideZonelessChangeDetection(),
          TodoService,
          { provide: StorageService, useValue: storageServiceSpy },
        ],
      });

      const newService = TestBed.inject(TodoService);

      expect(storageServiceSpy.getItem).toHaveBeenCalledWith('todos');
      expect(newService.todos().length).toBe(2);
    });

    it('should initialize with empty array when no stored todos', () => {
      expect(service.todos().length).toBe(0);
    });

    it('should set default filter to ALL', () => {
      expect(service.currentFilter()).toBe(TodoFilter.ALL);
    });
  });

  describe('addTodo', () => {
    it('should add a new todo', () => {
      const newTodo = service.addTodo({ title: 'New Todo' });

      expect(newTodo.title).toBe('New Todo');
      expect(newTodo.completed).toBe(false);
      expect(newTodo.id).toBeTruthy();
      expect(service.todos().length).toBe(1);
      expect(storageService.setItem).toHaveBeenCalled();
    });

    it('should trim whitespace from title', () => {
      const newTodo = service.addTodo({ title: '  Trimmed Todo  ' });

      expect(newTodo.title).toBe('Trimmed Todo');
    });

    it('should set createdAt and updatedAt dates', () => {
      const newTodo = service.addTodo({ title: 'Test' });

      expect(newTodo.createdAt).toBeInstanceOf(Date);
      expect(newTodo.updatedAt).toBeInstanceOf(Date);
    });

    it('should generate unique IDs', () => {
      const todo1 = service.addTodo({ title: 'Todo 1' });
      const todo2 = service.addTodo({ title: 'Todo 2' });

      expect(todo1.id).not.toBe(todo2.id);
    });
  });

  describe('updateTodo', () => {
    beforeEach(() => {
      service.addTodo({ title: 'Original Todo' });
    });

    it('should update todo title', () => {
      const todoId = service.todos()[0].id;
      const updated = service.updateTodo(todoId, { title: 'Updated Title' });

      expect(updated?.title).toBe('Updated Title');
      expect(service.todos()[0].title).toBe('Updated Title');
      expect(storageService.setItem).toHaveBeenCalled();
    });

    it('should update todo completed status', () => {
      const todoId = service.todos()[0].id;
      const updated = service.updateTodo(todoId, { completed: true });

      expect(updated?.completed).toBe(true);
      expect(service.todos()[0].completed).toBe(true);
    });

    it('should update updatedAt timestamp', (done) => {
      const todoId = service.todos()[0].id;
      const originalUpdatedAt = service.todos()[0].updatedAt;

      setTimeout(() => {
        const updated = service.updateTodo(todoId, { title: 'New' });
        expect(updated?.updatedAt.getTime()).toBeGreaterThan(originalUpdatedAt.getTime());
        done();
      }, 10);
    });

    it('should return null for non-existent todo', () => {
      const result = service.updateTodo('non-existent-id', { title: 'Test' });

      expect(result).toBeNull();
    });
  });

  describe('deleteTodo', () => {
    beforeEach(() => {
      service.addTodo({ title: 'Todo to delete' });
    });

    it('should delete todo by id', () => {
      const todoId = service.todos()[0].id;
      const result = service.deleteTodo(todoId);

      expect(result).toBe(true);
      expect(service.todos().length).toBe(0);
      expect(storageService.setItem).toHaveBeenCalled();
    });

    it('should return false for non-existent todo', () => {
      const result = service.deleteTodo('non-existent-id');

      expect(result).toBe(false);
      expect(service.todos().length).toBe(1);
    });
  });

  describe('toggleTodo', () => {
    beforeEach(() => {
      service.addTodo({ title: 'Todo to toggle' });
    });

    it('should toggle completed status from false to true', () => {
      const todoId = service.todos()[0].id;
      const toggled = service.toggleTodo(todoId);

      expect(toggled?.completed).toBe(true);
    });

    it('should toggle completed status from true to false', () => {
      const todoId = service.todos()[0].id;
      service.updateTodo(todoId, { completed: true });

      const toggled = service.toggleTodo(todoId);

      expect(toggled?.completed).toBe(false);
    });

    it('should return null for non-existent todo', () => {
      const result = service.toggleTodo('non-existent-id');

      expect(result).toBeNull();
    });
  });

  describe('clearCompleted', () => {
    beforeEach(() => {
      service.addTodo({ title: 'Active Todo' });
      const completedId = service.addTodo({ title: 'Completed Todo' }).id;
      service.updateTodo(completedId, { completed: true });
    });

    it('should remove all completed todos', () => {
      expect(service.todos().length).toBe(2);

      service.clearCompleted();

      expect(service.todos().length).toBe(1);
      expect(service.todos()[0].title).toBe('Active Todo');
      expect(storageService.setItem).toHaveBeenCalled();
    });

    it('should not affect active todos', () => {
      const activeTodo = service.todos()[0];

      service.clearCompleted();

      expect(service.todos()[0]).toEqual(activeTodo);
    });
  });

  describe('setFilter', () => {
    it('should set filter to ALL', () => {
      service.setFilter(TodoFilter.ALL);

      expect(service.currentFilter()).toBe(TodoFilter.ALL);
    });

    it('should set filter to ACTIVE', () => {
      service.setFilter(TodoFilter.ACTIVE);

      expect(service.currentFilter()).toBe(TodoFilter.ACTIVE);
    });

    it('should set filter to COMPLETED', () => {
      service.setFilter(TodoFilter.COMPLETED);

      expect(service.currentFilter()).toBe(TodoFilter.COMPLETED);
    });
  });

  describe('filteredTodos computed signal', () => {
    beforeEach(() => {
      service.addTodo({ title: 'Active 1' });
      service.addTodo({ title: 'Active 2' });
      const completedId = service.addTodo({ title: 'Completed' }).id;
      service.updateTodo(completedId, { completed: true });
    });

    it('should return all todos when filter is ALL', () => {
      service.setFilter(TodoFilter.ALL);

      expect(service.filteredTodos().length).toBe(3);
    });

    it('should return only active todos when filter is ACTIVE', () => {
      service.setFilter(TodoFilter.ACTIVE);

      const filtered = service.filteredTodos();
      expect(filtered.length).toBe(2);
      expect(filtered.every((t) => !t.completed)).toBe(true);
    });

    it('should return only completed todos when filter is COMPLETED', () => {
      service.setFilter(TodoFilter.COMPLETED);

      const filtered = service.filteredTodos();
      expect(filtered.length).toBe(1);
      expect(filtered.every((t) => t.completed)).toBe(true);
    });
  });

  describe('computed signals', () => {
    beforeEach(() => {
      service.addTodo({ title: 'Active 1' });
      service.addTodo({ title: 'Active 2' });
      const completedId = service.addTodo({ title: 'Completed' }).id;
      service.updateTodo(completedId, { completed: true });
    });

    it('should compute activeCount correctly', () => {
      expect(service.activeCount()).toBe(2);
    });

    it('should compute completedCount correctly', () => {
      expect(service.completedCount()).toBe(1);
    });

    it('should compute totalCount correctly', () => {
      expect(service.totalCount()).toBe(3);
    });

    it('should update counts when todos change', () => {
      const todoId = service.todos()[0].id;
      service.updateTodo(todoId, { completed: true });

      expect(service.activeCount()).toBe(1);
      expect(service.completedCount()).toBe(2);
      expect(service.totalCount()).toBe(3);
    });
  });
});
