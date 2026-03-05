import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddTodoComponent } from './add-todo.component';
import { AppStateService } from '../../../core/services/state.service';
import { signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { User } from '../../../core/models/user.model';

describe('AddTodoComponent', () => {
  let component: AddTodoComponent;
  let fixture: ComponentFixture<AddTodoComponent>;
  let mockStateService: jasmine.SpyObj<AppStateService>;

  const mockUser: User = {
    id: 1,
    name: 'Leanne Graham',
    email: 'sincere@april.biz',
    username: 'Bret',
    address: {
      street: 'Kulas Light',
      suite: 'Apt. 556',
      city: 'Gwenborough',
      zipcode: '92998-3874',
      geo: { lat: '-37.3159', lng: '81.1496' }
    },
    phone: '1-770-736-8031 x56442',
    website: 'hildegard.org',
    company: {
      name: 'Romaguera-Crona',
      catchPhrase: 'Multi-layered client-server neural-net',
      bs: 'harness real-time e-markets'
    }
  };

  beforeEach(async () => {
    mockStateService = jasmine.createSpyObj('AppStateService', 
      ['addTodo'],
      ['selectedUser$']
    );

    const userSignal = signal<User | undefined>(mockUser);
    Object.defineProperty(mockStateService, 'selectedUser$', { get: () => userSignal.asReadonly() });

    await TestBed.configureTestingModule({
      imports: [AddTodoComponent, ReactiveFormsModule, FontAwesomeModule],
      providers: [
        { provide: AppStateService, useValue: mockStateService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AddTodoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty form', () => {
    expect(component.form.get('title')?.value).toBe('');
    expect(component.form.invalid).toBeTrue();
  });

  it('should validate required field', () => {
    const titleControl = component.form.get('title');
    expect(titleControl?.valid).toBeFalse();
    expect(titleControl?.errors?.['required']).toBeTrue();
  });

  it('should not submit if form is invalid', () => {
    component.form.get('title')?.setValue('');
    component.submit();
    expect(mockStateService.addTodo).not.toHaveBeenCalled();
  });

  it('should not submit if no user selected', () => {
    const userSignal = signal<User | undefined>(undefined);
    Object.defineProperty(mockStateService, 'selectedUser$', { get: () => userSignal.asReadonly() });
    component.form.get('title')?.setValue('New Todo');
    component.submit();
    expect(mockStateService.addTodo).not.toHaveBeenCalled();
  });

  it('should submit valid form and add todo', () => {
    const todoTitle = 'New Todo';
    component.form.get('title')?.setValue(todoTitle);
    component.submit();
    
    expect(mockStateService.addTodo).toHaveBeenCalledWith(jasmine.objectContaining({
      userId: 1,
      title: todoTitle,
      completed: false
    }));
    expect(component.form.get('title')?.value).toBe(null);
  });

  it('should emit todoAdded event when todo is added', () => {
    spyOn(component.todoAdded, 'emit');
    component.form.get('title')?.setValue('New Todo');
    component.submit();
    expect(component.todoAdded.emit).toHaveBeenCalled();
  });

  it('should disable submit button when form is invalid', () => {
    component.form.get('title')?.setValue('');
    fixture.detectChanges();
    const submitButton = fixture.nativeElement.querySelector('button[type="submit"]');
    expect(submitButton.disabled).toBeTrue();
  });

  it('should enable submit button when form is valid', () => {
    component.form.get('title')?.setValue('Valid Todo');
    fixture.detectChanges();
    const submitButton = fixture.nativeElement.querySelector('button[type="submit"]');
    expect(submitButton.disabled).toBeFalse();
  });

  it('should show error message when field is touched and invalid', () => {
    const titleControl = component.form.get('title');
    titleControl?.setValue('');
    titleControl?.markAsTouched();
    fixture.detectChanges();
    const errorMessage = fixture.nativeElement.querySelector('.error-message');
    expect(errorMessage).toBeTruthy();
    expect(errorMessage.textContent).toContain('Title is required');
  });

  it('should have proper ARIA attributes', () => {
    const input = fixture.nativeElement.querySelector('input');
    const button = fixture.nativeElement.querySelector('button');
    const form = fixture.nativeElement.querySelector('form');
    
    expect(form.getAttribute('aria-label')).toBe('Add new todo form');
    expect(input.getAttribute('aria-label')).toBe('Enter todo title');
    expect(input.getAttribute('aria-required')).toBe('true');
    expect(button.getAttribute('aria-label')).toBe('Add todo');
  });
});