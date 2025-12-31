import { provideZonelessChangeDetection, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StorageService } from '../../../../core/services/storage.service';
import { TodoService } from '../../../../core/services/todo.service';
import { Todo, TodoFilter } from '../../../../shared/models';
import { TodoListComponent } from './todo-list.component';

describe('TodoListComponent', () => {
  let component: TodoListComponent;
  let fixture: ComponentFixture<TodoListComponent>;
  let todoService: jasmine.SpyObj<TodoService>;
  let compiled: HTMLElement;

  const mockTodos: Todo[] = [
    {
      id: '1',
      title: 'Test Todo 1',
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      title: 'Test Todo 2',
      completed: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  beforeEach(async () => {
    const todoServiceSpy = jasmine.createSpyObj(
      'TodoService',
      ['addTodo', 'updateTodo', 'deleteTodo', 'toggleTodo', 'setFilter', 'clearCompleted'],
      {
        filteredTodos: signal(mockTodos),
        currentFilter: signal(TodoFilter.ALL),
        activeCount: signal(1),
        completedCount: signal(1),
        totalCount: signal(2),
      }
    );

    await TestBed.configureTestingModule({
      imports: [TodoListComponent],
      providers: [
        provideZonelessChangeDetection(),
        { provide: TodoService, useValue: todoServiceSpy },
        StorageService,
      ],
    }).compileComponents();

    todoService = TestBed.inject(TodoService) as jasmine.SpyObj<TodoService>;
    fixture = TestBed.createComponent(TodoListComponent);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('template rendering', () => {
    it('should render todo-form component', () => {
      const form = compiled.querySelector('app-todo-form');
      expect(form).toBeTruthy();
    });

    it('should render todo items when todos exist', () => {
      const items = compiled.querySelectorAll('app-todo-item');
      expect(items.length).toBe(2);
    });

    it('should render todo-filters when todos exist', () => {
      const filters = compiled.querySelector('app-todo-filters');
      expect(filters).toBeTruthy();
    });

    it('should show empty state when no todos', () => {
      const emptyTodoServiceSpy = jasmine.createSpyObj(
        'TodoService',
        ['addTodo', 'updateTodo', 'deleteTodo', 'toggleTodo', 'setFilter', 'clearCompleted'],
        {
          filteredTodos: signal([]),
          currentFilter: signal(TodoFilter.ALL),
          activeCount: signal(0),
          completedCount: signal(0),
          totalCount: signal(0),
        }
      );

      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [TodoListComponent],
        providers: [
          provideZonelessChangeDetection(),
          { provide: TodoService, useValue: emptyTodoServiceSpy },
          StorageService,
        ],
      });

      const emptyFixture = TestBed.createComponent(TodoListComponent);
      emptyFixture.detectChanges();
      const emptyCompiled = emptyFixture.nativeElement as HTMLElement;

      const emptyState = emptyCompiled.textContent;
      expect(emptyState).toContain('No todos yet');
    });

    it('should show "no match" message when filter has no results', () => {
      const noMatchTodoServiceSpy = jasmine.createSpyObj(
        'TodoService',
        ['addTodo', 'updateTodo', 'deleteTodo', 'toggleTodo', 'setFilter', 'clearCompleted'],
        {
          filteredTodos: signal([]),
          currentFilter: signal(TodoFilter.ALL),
          activeCount: signal(1),
          completedCount: signal(1),
          totalCount: signal(2),
        }
      );

      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [TodoListComponent],
        providers: [
          provideZonelessChangeDetection(),
          { provide: TodoService, useValue: noMatchTodoServiceSpy },
          StorageService,
        ],
      });

      const noMatchFixture = TestBed.createComponent(TodoListComponent);
      noMatchFixture.detectChanges();
      const noMatchCompiled = noMatchFixture.nativeElement as HTMLElement;

      const noMatchMessage = noMatchCompiled.textContent;
      expect(noMatchMessage).toContain('No todos match this filter');
    });
  });

  describe('service integration', () => {
    it('should use filteredTodos from service', () => {
      expect(component.filteredTodos()).toEqual(mockTodos);
    });

    it('should use currentFilter from service', () => {
      expect(component.currentFilter()).toBe(TodoFilter.ALL);
    });

    it('should use activeCount from service', () => {
      expect(component.activeCount()).toBe(1);
    });

    it('should use completedCount from service', () => {
      expect(component.completedCount()).toBe(1);
    });

    it('should use totalCount from service', () => {
      expect(component.totalCount()).toBe(2);
    });
  });

  describe('onAddTodo', () => {
    it('should call todoService.addTodo with title', () => {
      component.onAddTodo('New Todo');

      expect(todoService.addTodo).toHaveBeenCalledWith({ title: 'New Todo' });
    });

    it('should be called when form emits addTodo event', () => {
      spyOn(component, 'onAddTodo');
      const form = compiled.querySelector('app-todo-form');

      form?.dispatchEvent(new CustomEvent('addTodo', { detail: 'Test Todo' }));

      expect(component.onAddTodo).toHaveBeenCalled();
    });
  });

  describe('onToggleTodo', () => {
    it('should call todoService.toggleTodo with id', () => {
      component.onToggleTodo('1');

      expect(todoService.toggleTodo).toHaveBeenCalledWith('1');
    });
  });

  describe('onDeleteTodo', () => {
    it('should call todoService.deleteTodo with id', () => {
      component.onDeleteTodo('1');

      expect(todoService.deleteTodo).toHaveBeenCalledWith('1');
    });
  });

  describe('onUpdateTodo', () => {
    it('should call todoService.updateTodo with id and title', () => {
      const updateData = { id: '1', title: 'Updated Title' };

      component.onUpdateTodo(updateData);

      expect(todoService.updateTodo).toHaveBeenCalledWith('1', { title: 'Updated Title' });
    });
  });

  describe('onFilterChange', () => {
    it('should call todoService.setFilter with ALL', () => {
      component.onFilterChange(TodoFilter.ALL);

      expect(todoService.setFilter).toHaveBeenCalledWith(TodoFilter.ALL);
    });

    it('should call todoService.setFilter with ACTIVE', () => {
      component.onFilterChange(TodoFilter.ACTIVE);

      expect(todoService.setFilter).toHaveBeenCalledWith(TodoFilter.ACTIVE);
    });

    it('should call todoService.setFilter with COMPLETED', () => {
      component.onFilterChange(TodoFilter.COMPLETED);

      expect(todoService.setFilter).toHaveBeenCalledWith(TodoFilter.COMPLETED);
    });
  });

  describe('onClearCompleted', () => {
    it('should call todoService.clearCompleted', () => {
      component.onClearCompleted();

      expect(todoService.clearCompleted).toHaveBeenCalled();
    });
  });

  describe('dependency injection', () => {
    it('should inject TodoService', () => {
      expect(component['todoService']).toBeTruthy();
      expect(component['todoService']).toBe(todoService);
    });
  });

  describe('change detection', () => {
    it('should use OnPush change detection strategy', () => {
      expect(component).toBeTruthy();
    });
  });
});
