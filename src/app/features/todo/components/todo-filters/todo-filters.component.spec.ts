import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoFilter } from '../../../../shared/models';
import { TodoFiltersComponent } from './todo-filters.component';

describe('TodoFiltersComponent', () => {
  let component: TodoFiltersComponent;
  let fixture: ComponentFixture<TodoFiltersComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoFiltersComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoFiltersComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('currentFilter', TodoFilter.ALL);
    fixture.componentRef.setInput('activeCount', 5);
    fixture.componentRef.setInput('completedCount', 3);
    compiled = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('template rendering', () => {
    it('should display active count', () => {
      const countText = compiled.textContent;
      expect(countText).toContain('5');
      expect(countText).toContain('items left');
    });

    it('should display singular "item" when count is 1', () => {
      fixture.componentRef.setInput('activeCount', 1);
      fixture.detectChanges();

      const countText = compiled.textContent;
      expect(countText).toContain('1');
      expect(countText).toContain('item left');
    });

    it('should render all three filter buttons', () => {
      const buttons = Array.from(compiled.querySelectorAll('button'));
      const filterButtons = buttons.filter(
        (btn) =>
          btn.textContent?.trim() === 'All' ||
          btn.textContent?.trim() === 'Active' ||
          btn.textContent?.trim() === 'Completed'
      );

      expect(filterButtons.length).toBe(3);
    });

    it('should render clear completed button', () => {
      const clearButton = Array.from(compiled.querySelectorAll('button')).find((btn) =>
        btn.textContent?.includes('Clear completed')
      );

      expect(clearButton).toBeTruthy();
    });
  });

  describe('filter button states', () => {
    it('should highlight ALL button when filter is ALL', () => {
      fixture.componentRef.setInput('currentFilter', TodoFilter.ALL);
      fixture.detectChanges();

      const allButton = Array.from(compiled.querySelectorAll('button')).find(
        (btn) => btn.textContent?.trim() === 'All'
      ) as HTMLButtonElement;

      expect(allButton.classList.contains('bg-indigo-600')).toBe(true);
      expect(allButton.classList.contains('text-white')).toBe(true);
    });

    it('should highlight ACTIVE button when filter is ACTIVE', () => {
      fixture.componentRef.setInput('currentFilter', TodoFilter.ACTIVE);
      fixture.detectChanges();

      const activeButton = Array.from(compiled.querySelectorAll('button')).find(
        (btn) => btn.textContent?.trim() === 'Active'
      ) as HTMLButtonElement;

      expect(activeButton.classList.contains('bg-indigo-600')).toBe(true);
      expect(activeButton.classList.contains('text-white')).toBe(true);
    });

    it('should highlight COMPLETED button when filter is COMPLETED', () => {
      fixture.componentRef.setInput('currentFilter', TodoFilter.COMPLETED);
      fixture.detectChanges();

      const completedButton = Array.from(compiled.querySelectorAll('button')).find(
        (btn) => btn.textContent?.trim() === 'Completed'
      ) as HTMLButtonElement;

      expect(completedButton.classList.contains('bg-indigo-600')).toBe(true);
      expect(completedButton.classList.contains('text-white')).toBe(true);
    });

    it('should not highlight non-selected buttons', () => {
      fixture.componentRef.setInput('currentFilter', TodoFilter.ALL);
      fixture.detectChanges();

      const activeButton = Array.from(compiled.querySelectorAll('button')).find(
        (btn) => btn.textContent?.trim() === 'Active'
      ) as HTMLButtonElement;

      expect(activeButton.classList.contains('bg-indigo-600')).toBe(false);
      expect(activeButton.classList.contains('text-gray-600')).toBe(true);
    });
  });

  describe('filter change events', () => {
    it('should emit filterChange event when ALL button is clicked', () => {
      spyOn(component.filterChange, 'emit');

      component.onFilterChange(TodoFilter.ALL);

      expect(component.filterChange.emit).toHaveBeenCalledWith(TodoFilter.ALL);
    });

    it('should emit filterChange event when ACTIVE button is clicked', () => {
      spyOn(component.filterChange, 'emit');

      component.onFilterChange(TodoFilter.ACTIVE);

      expect(component.filterChange.emit).toHaveBeenCalledWith(TodoFilter.ACTIVE);
    });

    it('should emit filterChange event when COMPLETED button is clicked', () => {
      spyOn(component.filterChange, 'emit');

      component.onFilterChange(TodoFilter.COMPLETED);

      expect(component.filterChange.emit).toHaveBeenCalledWith(TodoFilter.COMPLETED);
    });

    it('should call onFilterChange when filter button is clicked', () => {
      spyOn(component, 'onFilterChange');
      const activeButton = Array.from(compiled.querySelectorAll('button')).find(
        (btn) => btn.textContent?.trim() === 'Active'
      ) as HTMLButtonElement;

      activeButton.click();

      expect(component.onFilterChange).toHaveBeenCalledWith(TodoFilter.ACTIVE);
    });
  });

  describe('clear completed functionality', () => {
    it('should emit clearCompleted event on button click', () => {
      spyOn(component.clearCompleted, 'emit');

      component.onClearCompleted();

      expect(component.clearCompleted.emit).toHaveBeenCalled();
    });

    it('should disable clear button when no completed todos', () => {
      fixture.componentRef.setInput('completedCount', 0);
      fixture.detectChanges();

      const clearButton = Array.from(compiled.querySelectorAll('button')).find((btn) =>
        btn.textContent?.includes('Clear completed')
      ) as HTMLButtonElement;

      expect(clearButton.disabled).toBe(true);
    });

    it('should enable clear button when there are completed todos', () => {
      fixture.componentRef.setInput('completedCount', 3);
      fixture.detectChanges();

      const clearButton = Array.from(compiled.querySelectorAll('button')).find((btn) =>
        btn.textContent?.includes('Clear completed')
      ) as HTMLButtonElement;

      expect(clearButton.disabled).toBe(false);
    });

    it('should call onClearCompleted when button is clicked', () => {
      spyOn(component, 'onClearCompleted');
      const clearButton = Array.from(compiled.querySelectorAll('button')).find((btn) =>
        btn.textContent?.includes('Clear completed')
      ) as HTMLButtonElement;

      clearButton.click();

      expect(component.onClearCompleted).toHaveBeenCalled();
    });
  });

  describe('input signals', () => {
    it('should receive currentFilter input', () => {
      expect(component.currentFilter()).toBe(TodoFilter.ALL);
    });

    it('should receive activeCount input', () => {
      expect(component.activeCount()).toBe(5);
    });

    it('should receive completedCount input', () => {
      expect(component.completedCount()).toBe(3);
    });

    it('should update when inputs change', () => {
      fixture.componentRef.setInput('activeCount', 10);
      fixture.componentRef.setInput('completedCount', 7);
      fixture.detectChanges();

      expect(component.activeCount()).toBe(10);
      expect(component.completedCount()).toBe(7);
    });
  });

  describe('TodoFilter enum access', () => {
    it('should have access to TodoFilter enum', () => {
      expect(component.TodoFilter).toBe(TodoFilter);
      expect(component.TodoFilter.ALL).toBe('all');
      expect(component.TodoFilter.ACTIVE).toBe('active');
      expect(component.TodoFilter.COMPLETED).toBe('completed');
    });
  });
});
