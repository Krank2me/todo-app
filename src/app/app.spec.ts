import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { StorageService } from './core/services/storage.service';
import { TodoService } from './core/services/todo.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection(), TodoService, StorageService],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the main container with gradient background', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const mainContainer = compiled.querySelector('.min-h-screen');

    expect(mainContainer).toBeTruthy();
    expect(mainContainer?.classList.contains('bg-gradient-to-br')).toBe(true);
  });

  it('should render the header with title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const header = compiled.querySelector('header');

    expect(header).toBeTruthy();
    expect(header?.textContent).toContain('Todo App');
  });

  it('should render the subtitle', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Organize your tasks with style');
  });

  it('should render todo-list component', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const todoList = compiled.querySelector('app-todo-list');

    expect(todoList).toBeTruthy();
  });

  it('should render footer with technology stack', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const footer = compiled.querySelector('footer');

    expect(footer).toBeTruthy();
    expect(footer?.textContent).toContain('Angular 20');
    expect(footer?.textContent).toContain('Tailwind CSS');
    expect(footer?.textContent).toContain('TypeScript');
  });

  it('should render router-outlet', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const routerOutlet = compiled.querySelector('router-outlet');

    expect(routerOutlet).toBeTruthy();
  });

  it('should have proper responsive classes', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const container = compiled.querySelector('.max-w-4xl');

    expect(container).toBeTruthy();
    expect(container?.classList.contains('mx-auto')).toBe(true);
  });
});
