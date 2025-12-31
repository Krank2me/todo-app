import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../../../shared/models';
import { TodoItemComponent } from './todo-item.component';

describe('TodoItemComponent', () => {
  let component: TodoItemComponent;
  let fixture: ComponentFixture<TodoItemComponent>;
  let compiled: HTMLElement;

  const mockTodo: Todo = {
    id: '1',
    title: 'Test Todo',
    completed: false,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoItemComponent, FormsModule],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoItemComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('todo', mockTodo);
    compiled = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('template rendering', () => {
    it('should display todo title', () => {
      const titleElement = compiled.querySelector('p');
      expect(titleElement?.textContent?.trim()).toBe('Test Todo');
    });

    it('should render checkbox', () => {
      const checkbox = compiled.querySelector('input[type="checkbox"]');
      expect(checkbox).toBeTruthy();
    });

    it('should render edit button', () => {
      const editButton = compiled.querySelector('button[title="Edit"]');
      expect(editButton).toBeTruthy();
    });

    it('should render delete button', () => {
      const deleteButton = compiled.querySelector('button[title="Delete"]');
      expect(deleteButton).toBeTruthy();
    });

    it('should apply line-through class when completed', () => {
      const completedTodo = { ...mockTodo, completed: true };
      fixture.componentRef.setInput('todo', completedTodo);
      fixture.detectChanges();

      const titleElement = compiled.querySelector('p');
      expect(titleElement?.classList.contains('line-through')).toBe(true);
    });

    it('should check checkbox when todo is completed', () => {
      const completedTodo = { ...mockTodo, completed: true };
      fixture.componentRef.setInput('todo', completedTodo);
      fixture.detectChanges();

      const checkbox = compiled.querySelector('input[type="checkbox"]') as HTMLInputElement;
      expect(checkbox.checked).toBe(true);
    });
  });

  describe('toggle functionality', () => {
    it('should emit toggleTodo event on checkbox change', () => {
      spyOn(component.toggleTodo, 'emit');

      component.onToggle();

      expect(component.toggleTodo.emit).toHaveBeenCalledWith('1');
    });

    it('should call onToggle when checkbox is clicked', () => {
      spyOn(component, 'onToggle');
      const checkbox = compiled.querySelector('input[type="checkbox"]') as HTMLInputElement;

      checkbox.click();

      expect(component.onToggle).toHaveBeenCalled();
    });
  });

  describe('delete functionality', () => {
    it('should emit deleteTodo event on delete button click', () => {
      spyOn(component.deleteTodo, 'emit');

      component.onDelete();

      expect(component.deleteTodo.emit).toHaveBeenCalledWith('1');
    });

    it('should call onDelete when delete button is clicked', () => {
      spyOn(component, 'onDelete');
      const deleteButton = compiled.querySelector('button[title="Delete"]') as HTMLButtonElement;

      deleteButton.click();

      expect(component.onDelete).toHaveBeenCalled();
    });
  });

  describe('edit mode', () => {
    it('should enter edit mode on startEdit', () => {
      component.startEdit();

      expect(component.isEditing()).toBe(true);
      expect(component.editTitle()).toBe('Test Todo');
    });

    it('should show edit input when in edit mode', () => {
      component.startEdit();
      fixture.detectChanges();

      const editInput = compiled.querySelector('input[type="text"]');
      expect(editInput).toBeTruthy();
    });

    it('should hide normal view when in edit mode', () => {
      component.startEdit();
      fixture.detectChanges();

      const checkbox = compiled.querySelector('input[type="checkbox"]');
      expect(checkbox).toBeFalsy();
    });

    it('should show save and cancel buttons in edit mode', () => {
      component.startEdit();
      fixture.detectChanges();

      const saveButton = Array.from(compiled.querySelectorAll('button')).find(
        (btn) => btn.textContent?.trim() === 'Save'
      );
      const cancelButton = Array.from(compiled.querySelectorAll('button')).find(
        (btn) => btn.textContent?.trim() === 'Cancel'
      );

      expect(saveButton).toBeTruthy();
      expect(cancelButton).toBeTruthy();
    });
  });

  describe('edit operations', () => {
    beforeEach(() => {
      component.startEdit();
      fixture.detectChanges();
    });

    it('should update editTitle signal on input', () => {
      const mockEvent = {
        target: { value: 'Updated Title' },
      } as unknown as Event;

      component.onEditInput(mockEvent);

      expect(component.editTitle()).toBe('Updated Title');
    });

    it('should emit updateTodo event on save with trimmed title', () => {
      spyOn(component.updateTodo, 'emit');
      component.editTitle.set('  Updated Todo  ');

      component.saveEdit();

      expect(component.updateTodo.emit).toHaveBeenCalledWith({
        id: '1',
        title: 'Updated Todo',
      });
    });

    it('should exit edit mode after save', () => {
      component.editTitle.set('Updated Todo');

      component.saveEdit();

      expect(component.isEditing()).toBe(false);
    });

    it('should not emit if title is empty', () => {
      spyOn(component.updateTodo, 'emit');
      component.editTitle.set('   ');

      component.saveEdit();

      expect(component.updateTodo.emit).not.toHaveBeenCalled();
      expect(component.isEditing()).toBe(false);
    });

    it('should not emit if title is unchanged', () => {
      spyOn(component.updateTodo, 'emit');
      component.editTitle.set('Test Todo');

      component.saveEdit();

      expect(component.updateTodo.emit).not.toHaveBeenCalled();
      expect(component.isEditing()).toBe(false);
    });

    it('should cancel edit and restore original state', () => {
      component.editTitle.set('Changed Title');

      component.cancelEdit();

      expect(component.isEditing()).toBe(false);
      expect(component.editTitle()).toBe('');
    });
  });

  describe('keyboard navigation', () => {
    beforeEach(() => {
      component.startEdit();
      fixture.detectChanges();
    });

    it('should save on Enter key', () => {
      spyOn(component, 'saveEdit');
      const event = new KeyboardEvent('keydown', { key: 'Enter' });

      component.onKeyDown(event);

      expect(component.saveEdit).toHaveBeenCalled();
    });

    it('should cancel on Escape key', () => {
      spyOn(component, 'cancelEdit');
      const event = new KeyboardEvent('keydown', { key: 'Escape' });

      component.onKeyDown(event);

      expect(component.cancelEdit).toHaveBeenCalled();
    });

    it('should not trigger on other keys', () => {
      spyOn(component, 'saveEdit');
      spyOn(component, 'cancelEdit');
      const event = new KeyboardEvent('keydown', { key: 'a' });

      component.onKeyDown(event);

      expect(component.saveEdit).not.toHaveBeenCalled();
      expect(component.cancelEdit).not.toHaveBeenCalled();
    });
  });

  describe('input signal', () => {
    it('should receive todo input', () => {
      expect(component.todo()).toEqual(mockTodo);
    });

    it('should update when todo input changes', () => {
      const updatedTodo = { ...mockTodo, title: 'Updated' };
      fixture.componentRef.setInput('todo', updatedTodo);
      fixture.detectChanges();

      expect(component.todo().title).toBe('Updated');
    });
  });
});
