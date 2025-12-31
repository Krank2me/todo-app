import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TodoFilter } from '../../../../shared/models';

@Component({
  selector: 'app-todo-filters',
  imports: [],
  templateUrl: './todo-filters.component.html',
  styleUrl: './todo-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoFiltersComponent {
  currentFilter = input.required<TodoFilter>();
  activeCount = input.required<number>();
  completedCount = input.required<number>();

  filterChange = output<TodoFilter>();
  clearCompleted = output<void>();

  readonly TodoFilter = TodoFilter;

  onFilterChange(filter: TodoFilter): void {
    this.filterChange.emit(filter);
  }

  onClearCompleted(): void {
    this.clearCompleted.emit();
  }
}
