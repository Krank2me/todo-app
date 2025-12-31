import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../../../shared/models';

@Component({
  selector: 'app-todo-item',
  imports: [FormsModule],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoItemComponent {
  todo = input.required<Todo>();

  toggleTodo = output<string>();
  deleteTodo = output<string>();
  updateTodo = output<{ id: string; title: string }>();

  isEditing = signal(false);
  editTitle = signal('');

  onToggle(): void {
    this.toggleTodo.emit(this.todo().id);
  }

  onDelete(): void {
    this.deleteTodo.emit(this.todo().id);
  }

  startEdit(): void {
    this.editTitle.set(this.todo().title);
    this.isEditing.set(true);
  }

  cancelEdit(): void {
    this.isEditing.set(false);
    this.editTitle.set('');
  }

  saveEdit(): void {
    const title = this.editTitle().trim();
    if (title && title !== this.todo().title) {
      this.updateTodo.emit({ id: this.todo().id, title });
    }
    this.isEditing.set(false);
  }

  onEditInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.editTitle.set(input.value);
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.saveEdit();
    } else if (event.key === 'Escape') {
      this.cancelEdit();
    }
  }
}
