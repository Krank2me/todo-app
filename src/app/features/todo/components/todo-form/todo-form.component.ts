import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  imports: [FormsModule],
  templateUrl: './todo-form.component.html',
  styleUrl: './todo-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoFormComponent {
  todoTitle = signal('');
  addTodo = output<string>();

  onSubmit(): void {
    const title = this.todoTitle().trim();
    if (title) {
      this.addTodo.emit(title);
      this.todoTitle.set('');
    }
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.todoTitle.set(input.value);
  }
}
