import { computed, Injectable, signal } from '@angular/core';
import { CreateTodoDto, Todo, TodoFilter, UpdateTodoDto } from '../../shared/models';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly STORAGE_KEY = 'todos';

  private todosSignal = signal<Todo[]>([]);
  private filterSignal = signal<TodoFilter>(TodoFilter.ALL);

  todos = this.todosSignal.asReadonly();
  currentFilter = this.filterSignal.asReadonly();

  filteredTodos = computed(() => {
    const todos = this.todosSignal();
    const filter = this.filterSignal();

    switch (filter) {
      case TodoFilter.ACTIVE:
        return todos.filter((todo) => !todo.completed);
      case TodoFilter.COMPLETED:
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  });

  activeCount = computed(() => this.todosSignal().filter((todo) => !todo.completed).length);

  completedCount = computed(() => this.todosSignal().filter((todo) => todo.completed).length);

  totalCount = computed(() => this.todosSignal().length);

  constructor(private storageService: StorageService) {
    this.loadTodos();
  }

  private loadTodos(): void {
    const storedTodos = this.storageService.getItem<Todo[]>(this.STORAGE_KEY);
    if (storedTodos) {
      const todos = storedTodos.map((todo) => ({
        ...todo,
        createdAt: new Date(todo.createdAt),
        updatedAt: new Date(todo.updatedAt),
      }));
      this.todosSignal.set(todos);
    }
  }

  private saveTodos(): void {
    this.storageService.setItem(this.STORAGE_KEY, this.todosSignal());
  }

  addTodo(dto: CreateTodoDto): Todo {
    const newTodo: Todo = {
      id: this.generateId(),
      title: dto.title.trim(),
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.todosSignal.update((todos) => [...todos, newTodo]);
    this.saveTodos();
    return newTodo;
  }

  updateTodo(id: string, dto: UpdateTodoDto): Todo | null {
    const todos = this.todosSignal();
    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
      return null;
    }

    const updatedTodo: Todo = {
      ...todos[index],
      ...dto,
      updatedAt: new Date(),
    };

    this.todosSignal.update((todos) => [
      ...todos.slice(0, index),
      updatedTodo,
      ...todos.slice(index + 1),
    ]);

    this.saveTodos();
    return updatedTodo;
  }

  deleteTodo(id: string): boolean {
    const todos = this.todosSignal();
    const filteredTodos = todos.filter((todo) => todo.id !== id);

    if (filteredTodos.length === todos.length) {
      return false;
    }

    this.todosSignal.set(filteredTodos);
    this.saveTodos();
    return true;
  }

  toggleTodo(id: string): Todo | null {
    const todo = this.todosSignal().find((t) => t.id === id);
    if (!todo) {
      return null;
    }
    return this.updateTodo(id, { completed: !todo.completed });
  }

  clearCompleted(): void {
    this.todosSignal.update((todos) => todos.filter((todo) => !todo.completed));
    this.saveTodos();
  }

  setFilter(filter: TodoFilter): void {
    this.filterSignal.set(filter);
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
