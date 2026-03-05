import { TestBed } from '@angular/core/testing';
import { AppStateService } from './state.service';
import { User } from '../models/user.model';
import { Todo } from '../models/todo.model';

describe('AppStateService', () => {
  let service: AppStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AppStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('User Management', () => {
    const mockUsers: User[] = [
      { id: 1, name: 'User 1', email: 'user1@test.com', username: 'user1', 
        address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '', lng: '' } },
        phone: '', website: '', company: { name: '', catchPhrase: '', bs: '' } },
      { id: 2, name: 'User 2', email: 'user2@test.com', username: 'user2',
        address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '', lng: '' } },
        phone: '', website: '', company: { name: '', catchPhrase: '', bs: '' } }
    ];

    it('should set users', () => {
      service.setUsers(mockUsers);
      expect(service.users$()).toEqual(mockUsers);
    });

    it('should select user by id', () => {
      service.setUsers(mockUsers);
      service.selectUser(1);
      expect(service.selectedUser$()?.id).toBe(1);
    });

    it('should return undefined for non-existent user', () => {
      service.setUsers(mockUsers);
      service.selectUser(999);
      expect(service.selectedUser$()).toBeUndefined();
    });
  });

  describe('Todo Management', () => {
    const mockTodos: Todo[] = [
      { id: 1, userId: 1, title: 'Todo 1', completed: false },
      { id: 2, userId: 1, title: 'Todo 2', completed: true },
      { id: 3, userId: 2, title: 'Todo 3', completed: false }
    ];

    it('should set todos', () => {
      service.setTodos(mockTodos);
      expect(service.todos$()).toEqual(mockTodos);
    });

    it('should filter todos by selected user', () => {
      service.setTodos(mockTodos);
      service.selectUser(1);
      expect(service.todosForSelectedUser$().length).toBe(2);
      expect(service.todosForSelectedUser$().every(t => t.userId === 1)).toBeTrue();
    });

    it('should add new todo', () => {
      service.setTodos(mockTodos);
      const newTodo: Todo = { id: 4, userId: 1, title: 'New Todo', completed: false };
      service.addTodo(newTodo);
      expect(service.todos$().length).toBe(4);
      expect(service.todos$().find(t => t.id === 4)).toEqual(newTodo);
    });

    it('should update existing todo', () => {
      service.setTodos(mockTodos);
      const updatedTodo = { ...mockTodos[0], completed: true };
      service.updateTodo(updatedTodo);
      expect(service.todos$()[0].completed).toBeTrue();
    });
  });

  describe('Loading and Error States', () => {
    it('should set loading users state', () => {
      service.setLoadingUsers(true);
      expect(service.loadingUsers$()).toBeTrue();
      service.setLoadingUsers(false);
      expect(service.loadingUsers$()).toBeFalse();
    });

    it('should set loading todos state', () => {
      service.setLoadingTodos(true);
      expect(service.loadingTodos$()).toBeTrue();
      service.setLoadingTodos(false);
      expect(service.loadingTodos$()).toBeFalse();
    });

    it('should set error message', () => {
      const errorMsg = 'Test error';
      service.setError(errorMsg);
      expect(service.error$()).toBe(errorMsg);
      service.setError(null);
      expect(service.error$()).toBeNull();
    });
  });
});