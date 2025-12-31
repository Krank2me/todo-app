import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TodoService } from '../../../../core/services/todo.service';
import { TodoFilter } from '../../../../shared/models';
import { TodoFiltersComponent } from '../todo-filters/todo-filters.component';
import { TodoFormComponent } from '../todo-form/todo-form.component';
import { TodoItemComponent } from '../todo-item/todo-item.component';

@Component({
  selector: 'app-todo-list',
  imports: [TodoFormComponent, TodoItemComponent, TodoFiltersComponent],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoListComponent {
  private todoService = inject(TodoService);

  filteredTodos = this.todoService.filteredTodos;
  currentFilter = this.todoService.currentFilter;
  activeCount = this.todoService.activeCount;
  completedCount = this.todoService.completedCount;
  totalCount = this.todoService.totalCount;

  onAddTodo(title: string): void {
    this.todoService.addTodo({ title });
  }

  onToggleTodo(id: string): void {
    this.todoService.toggleTodo(id);
  }

  onDeleteTodo(id: string): void {
    this.todoService.deleteTodo(id);
  }

  onUpdateTodo(data: { id: string; title: string }): void {
    this.todoService.updateTodo(data.id, { title: data.title });
  }

  onFilterChange(filter: TodoFilter): void {
    this.todoService.setFilter(filter);
  }

  onClearCompleted(): void {
    this.todoService.clearCompleted();
  }
}
