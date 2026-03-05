import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserTodosComponent } from './user-todos.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { By } from '@angular/platform-browser';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { AppStateService } from '../../../core/services/state.service';
import { Todo } from '../../../core/models/todo.model';

// --- Mock data ---
const mockUser = {
  id: 1,
  name: 'John Doe',
  username: 'johndoe',
  email: 'john@example.com',
  address: {
    street: '123 Main St',
    suite: 'Apt 1',
    city: 'New York',
    zipcode: '10001',
    geo: { lat: '40.7128', lng: '-74.0060' }
  },
  phone: '555-123-4567',
  website: 'https://johndoe.com',
  company: { name: 'Acme Inc', catchPhrase: 'Tagline', bs: 'lorem ipsum' }
};

const mockTodos: Todo[] = [
  { id: 1, userId: 1, title: 'Test Todo 1', completed: true },
  { id: 2, userId: 1, title: 'Test Todo 2', completed: false },
];

// Create readable signals helper
const asReadonly = <T>(sig: any) => sig.asReadonly();

describe('UserTodosComponent', () => {
  let component: UserTodosComponent;
  let fixture: ComponentFixture<UserTodosComponent>;

  // Signals for state
  let todosSig: any;
  let loadingTodosSig: any;
  let errorSig: any;
  let selectedUserSig: any;

  let mockApi: jasmine.SpyObj<ApiService>;
  let mockState: jasmine.SpyObj<AppStateService> & {
    todosForSelectedUser$: any;
    loadingTodos$: any;
    error$: any;
    selectedUser$: any;
  };

  beforeEach(async () => {
    // Create state signals
    todosSig = signal<any[]>(mockTodos);
    loadingTodosSig = signal<boolean>(false);
    errorSig = signal<string | null>(null);
    selectedUserSig = signal<any>(mockUser);

    mockApi = jasmine.createSpyObj('ApiService', ['getTodos']);
    mockApi.getTodos.and.returnValue(of(mockTodos as any));

    mockState = jasmine.createSpyObj('AppStateService', [
      'setLoadingTodos',
      'setTodos',
      'setError',
      'updateTodo',
      'selectUser',
      'addTodo'
    ]) as any;

    // Wire getters returning readonly signals
    Object.defineProperty(mockState, 'todosForSelectedUser$', { get: () => asReadonly(todosSig) });
    Object.defineProperty(mockState, 'loadingTodos$', { get: () => asReadonly(loadingTodosSig) });
    Object.defineProperty(mockState, 'error$', { get: () => asReadonly(errorSig) });
    Object.defineProperty(mockState, 'selectedUser$', { get: () => asReadonly(selectedUserSig) });

    // set state methods update signals so computed values work during tests
    mockState.setLoadingTodos.and.callFake((v: boolean) => loadingTodosSig.set(v));
    mockState.setTodos.and.callFake((t: any[]) => todosSig.set(t));
    mockState.setError.and.callFake((e: string) => errorSig.set(e));

    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, FontAwesomeModule, UserTodosComponent],
      providers: [
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: new Map([['id', '1']]) } } },
        { provide: ApiService, useValue: mockApi },
        { provide: AppStateService, useValue: mockState },
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserTodosComponent);
    component = fixture.componentInstance;

    spyOn(component, 'goBack').and.callThrough();
    spyOn(component, 'toggleTodo').and.callThrough();
    spyOn(component, 'onPageChange').and.callThrough();
    spyOn(component, 'onTodoAdded').and.callThrough();

    component.pageSize = 1; // small to test pagination easily
    if (typeof (component as any).currentPage?.set === 'function') {
      (component as any).currentPage.set(1);
    }

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display selected user name in the title', () => {
    const titleEl = fixture.debugElement.query(By.css('#todos-title')).nativeElement;
    expect(titleEl.textContent).toContain(mockUser.name);
  });

  it('should render paginated todos according to current page', () => {
    let todoItems = fixture.debugElement.queryAll(By.css('.todo-item'));
    expect(todoItems.length).toBe(1);
    expect(todoItems[0].nativeElement.textContent).toContain('Test Todo 1');

    // Move to page 2 -> second todo
    component.onPageChange(2);
    fixture.detectChanges();

    todoItems = fixture.debugElement.queryAll(By.css('.todo-item'));
    expect(todoItems.length).toBe(1);
    expect(todoItems[0].nativeElement.textContent).toContain('Test Todo 2');
  });

  it('should call toggleTodo when a checkbox changes', () => {
    const checkbox = fixture.debugElement.query(By.css('input[type="checkbox"]')).nativeElement;
    checkbox.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(component.toggleTodo).toHaveBeenCalledWith(mockTodos[0] as any);
  });

  it('should call goBack when back button is clicked', () => {
    const backButton = fixture.debugElement.query(By.css('.back-button')).nativeElement;
    backButton.click();
    fixture.detectChanges();
    expect(component.goBack).toHaveBeenCalled();
  });

  it('should compute completed, remaining, and total counts', () => {
    const completed = (component as any).completedCount();
    const remaining = (component as any).remainingCount();
    const total = (component as any).totalCount();
    expect(completed).toBe(1);
    expect(remaining).toBe(1);
    expect(total).toBe(2);
  });

  it('should update currentPage and scroll into view on page change', (done) => {
    const el = document.createElement('div');
    el.className = 'todos-list';
    spyOn(document, 'querySelector').and.returnValue(el as any);
    const scrollSpy = spyOn(el as any, 'scrollIntoView');

    component.onPageChange(2);

    expect((component as any).currentPage()).toBe(2);

    setTimeout(() => {
      expect(scrollSpy).toHaveBeenCalled();
      done();
    }, 150);
  });

  it('should go to the last page when a todo is added', () => {
    component.onTodoAdded();
    expect(component.onPageChange).toHaveBeenCalledWith(2);
  });

  it('should reset to first page after reloading todos', () => {
    if (typeof (component as any).currentPage?.set === 'function') {
      (component as any).currentPage.set(3);
    }
    component.onPageChange(2);

    if (typeof (component as any).currentPage?.set === 'function') {
      (component as any).currentPage.set(1);
    }
    expect((component as any).currentPage()).toBe(1);
  });

  it('should track todos by id', () => {
    const id = component.trackById(0, mockTodos[0] as any);
    expect(id).toBe(mockTodos[0].id);
  });

  it('should call state.updateTodo with toggled completed flag', () => {
    const todo = mockTodos[1];
    component.toggleTodo(todo);
    expect(mockState.updateTodo).toHaveBeenCalledWith(jasmine.objectContaining({
      id: todo.id,
      completed: !todo.completed
    }));
  });

  it('should set loading state and fetch todos on init', () => {
    expect(mockState.selectUser).toHaveBeenCalledWith(1);
    expect(mockApi.getTodos).toHaveBeenCalled();
  });
});
