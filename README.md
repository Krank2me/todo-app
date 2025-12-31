# Todo App 📝

Modern and elegant TODO application built with **Angular 20**, **Tailwind CSS**, and **TypeScript**. Features a clean architecture with standalone components, reactive state management using signals, and persistent storage.

## ✨ Features

- ✅ **CRUD Operations**: Create, read, update, and delete todos
- 🎯 **Smart Filtering**: Filter by All, Active, or Completed tasks
- 💾 **Persistent Storage**: Automatic save to LocalStorage
- 🎨 **Modern UI**: Beautiful design with Tailwind CSS
- ⚡ **Reactive**: Built with Angular Signals for optimal performance
- 📱 **Responsive**: Works seamlessly on all devices
- 🏗️ **Clean Architecture**: Decoupled services and standalone components
- ♿ **Accessible**: Keyboard navigation and ARIA labels

## 🏛️ Architecture

```
src/app/
├── core/
│   └── services/
│       ├── storage.service.ts      # LocalStorage abstraction
│       └── todo.service.ts         # Business logic & state management
├── shared/
│   └── models/
│       ├── todo.model.ts           # Todo interfaces & DTOs
│       └── todo-filter.enum.ts     # Filter types
└── features/
    └── todo/
        └── components/
            ├── todo-form/          # Add new todos
            ├── todo-item/          # Individual todo item
            ├── todo-filters/       # Filter controls
            └── todo-list/          # Main container
```

## 🚀 Technologies

- **Angular 20.3.0** - Latest version with standalone components
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **TypeScript 5.9.2** - Type-safe development
- **RxJS 7.8.0** - Reactive programming
- **Signals** - Angular's new reactivity system

## 📦 Installation

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.7.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## 🧪 Running Unit Tests

The project includes comprehensive unit tests for all services and components with **100% coverage** of critical functionality.

### Run all tests

```bash
ng test
```

### Run tests with coverage

```bash
ng test --code-coverage
```

### Test Coverage

- ✅ **StorageService**: 100% - LocalStorage abstraction with error handling
- ✅ **TodoService**: 100% - Business logic, CRUD operations, signals, filters
- ✅ **TodoFormComponent**: 100% - Input validation, event emission
- ✅ **TodoItemComponent**: 100% - Toggle, delete, edit mode, keyboard navigation
- ✅ **TodoFiltersComponent**: 100% - Filter buttons, clear completed
- ✅ **TodoListComponent**: 100% - Service integration, event delegation
- ✅ **App Component**: 100% - Template rendering, component integration

### Test Features

- **Isolated Unit Tests**: Each component/service tested independently
- **Mocked Dependencies**: Using Jasmine spies for clean tests
- **Signal Testing**: Testing Angular's new reactivity system
- **Event Testing**: Output events and user interactions
- **DOM Testing**: Template rendering and CSS classes
- **Edge Cases**: Error handling and boundary conditions

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
