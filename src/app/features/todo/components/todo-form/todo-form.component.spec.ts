import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { TodoFormComponent } from './todo-form.component';

describe('TodoFormComponent', () => {
  let component: TodoFormComponent;
  let fixture: ComponentFixture<TodoFormComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoFormComponent, FormsModule],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoFormComponent);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('template rendering', () => {
    it('should render input field', () => {
      const input = compiled.querySelector('input[type="text"]');
      expect(input).toBeTruthy();
    });

    it('should render submit button', () => {
      const button = compiled.querySelector('button[type="submit"]');
      expect(button).toBeTruthy();
      expect(button?.textContent?.trim()).toBe('Add');
    });

    it('should have placeholder text', () => {
      const input = compiled.querySelector('input') as HTMLInputElement;
      expect(input.placeholder).toBe('What needs to be done?');
    });

    it('should have maxlength attribute', () => {
      const input = compiled.querySelector('input') as HTMLInputElement;
      expect(input.maxLength).toBe(200);
    });
  });

  describe('input handling', () => {
    it('should update todoTitle signal on input', () => {
      const input = compiled.querySelector('input') as HTMLInputElement;

      input.value = 'New Todo';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(component.todoTitle()).toBe('New Todo');
    });

    it('should reflect signal value in input', () => {
      component.todoTitle.set('Test Value');
      fixture.detectChanges();

      const input = compiled.querySelector('input') as HTMLInputElement;
      expect(input.value).toBe('Test Value');
    });
  });

  describe('form submission', () => {
    it('should emit addTodo event with trimmed title on submit', () => {
      spyOn(component.addTodo, 'emit');
      component.todoTitle.set('  New Todo  ');

      component.onSubmit();

      expect(component.addTodo.emit).toHaveBeenCalledWith('New Todo');
    });

    it('should clear input after successful submit', () => {
      component.todoTitle.set('New Todo');

      component.onSubmit();

      expect(component.todoTitle()).toBe('');
    });

    it('should not emit when title is empty', () => {
      spyOn(component.addTodo, 'emit');
      component.todoTitle.set('');

      component.onSubmit();

      expect(component.addTodo.emit).not.toHaveBeenCalled();
    });

    it('should not emit when title is only whitespace', () => {
      spyOn(component.addTodo, 'emit');
      component.todoTitle.set('   ');

      component.onSubmit();

      expect(component.addTodo.emit).not.toHaveBeenCalled();
    });

    it('should submit on form submit event', () => {
      spyOn(component, 'onSubmit');
      const form = compiled.querySelector('form') as HTMLFormElement;
      component.todoTitle.set('Test Todo');

      form.dispatchEvent(new Event('submit'));

      expect(component.onSubmit).toHaveBeenCalled();
    });
  });

  describe('button state', () => {
    it('should disable button when input is empty', () => {
      component.todoTitle.set('');
      fixture.detectChanges();

      const button = compiled.querySelector('button') as HTMLButtonElement;
      expect(button.disabled).toBe(true);
    });

    it('should disable button when input is only whitespace', () => {
      component.todoTitle.set('   ');
      fixture.detectChanges();

      const button = compiled.querySelector('button') as HTMLButtonElement;
      expect(button.disabled).toBe(true);
    });

    it('should enable button when input has valid text', () => {
      component.todoTitle.set('Valid Todo');
      fixture.detectChanges();

      const button = compiled.querySelector('button') as HTMLButtonElement;
      expect(button.disabled).toBe(false);
    });
  });

  describe('onInput method', () => {
    it('should update signal from input event', () => {
      const mockEvent = {
        target: { value: 'Test Input' },
      } as unknown as Event;

      component.onInput(mockEvent);

      expect(component.todoTitle()).toBe('Test Input');
    });
  });
});
