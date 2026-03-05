import { Injectable, signal, computed } from '@angular/core';
import { User } from '../models/user.model';
import { Todo } from '../models/todo.model';

@Injectable({ providedIn: 'root' })
export class AppStateService {
  private users = signal<User[]>([]);
  private todos = signal<Todo[]>([]);
  private selectedUserId = signal<number | null>(null);

  private loadingUsers = signal(false);
  private loadingTodos = signal(false);
  private error = signal<string | null>(null);

  readonly users$ = computed(() => this.users());
  readonly todos$ = computed(() => this.todos());
  readonly error$ = computed(() => this.error());
  readonly loadingUsers$ = computed(() => this.loadingUsers());
  readonly loadingTodos$ = computed(() => this.loadingTodos());

  readonly selectedUser$ = computed(() =>
    this.users().find(u => u.id === this.selectedUserId())
  );

  readonly todosForSelectedUser$ = computed(() =>
    this.todos().filter(t => t.userId === this.selectedUserId())
  );

  setUsers(users: User[]) {
    this.users.set(users);
  }

  setTodos(todos: Todo[]) {
    this.todos.set(todos);
  }

  selectUser(id: number) {
    this.selectedUserId.set(id);
  }

  addTodo(todo: Todo) {
    this.todos.update(t => [...t, todo]);
  }

  updateTodo(updatedTodo: Todo) {
    this.todos.update(todos => 
      todos.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo)
    );
  }

  setLoadingUsers(value: boolean) {
    this.loadingUsers.set(value);
  }

  setLoadingTodos(value: boolean) {
    this.loadingTodos.set(value);
  }

  setError(message: string | null) {
    this.error.set(message);
  }
}