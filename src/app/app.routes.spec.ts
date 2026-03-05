import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, RouterOutlet } from '@angular/router';
import { Location } from '@angular/common';
import { routes } from './app.routes';
import { USERS_ROUTES } from './features/users/users.routes';
import { TODOS_ROUTES } from './features/todos/todos.routes';
import { UsersListComponent } from './features/users/users-list.component';
import { UserTodosComponent } from './features/todos/user-todo/user-todos.component';
import { Component } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
@Component({
  selector: 'app-host',
  standalone: true,
  template: '<router-outlet></router-outlet>',
  imports: [RouterOutlet]
})
class HostComponent {}

describe('App Routes', () => {
  let router: Router;
  let location: Location;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [
      
        provideRouter(routes),
        provideHttpClient()
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    location = TestBed.inject(Location);

    // Initialize navigation
    const fixture = TestBed.createComponent(HostComponent);
    router.initialNavigation();
    fixture.detectChanges();
  });

  it('should navigate to root and render UsersListComponent via lazy route', async () => {
    await router.navigate(['']);

    expect(USERS_ROUTES[0].component).toBe(UsersListComponent);

    expect(location.path()).toBe('');
  });

  it('should navigate to /users/:id and render UserTodosComponent via lazy route', async () => {
    await router.navigate(['/users', 1]);

    expect(TODOS_ROUTES[0].component).toBe(UserTodosComponent);

    expect(location.path()).toBe('/users/1');
  });

  it('should redirect unknown paths to root', async () => {
    await router.navigate(['/unknown/path']);
    expect(location.path()).toBe('');
  });

  it('should preserve route parameters for /users/:id', async () => {
    await router.navigate(['/users', 123]);
    const urlTree = router.parseUrl(router.url);

    const segments = urlTree.root.children['primary']?.segments ?? [];
    expect(segments[0]?.path).toBe('users');
    expect(segments[1]?.path).toBe('123');
  });

  it('should have exactly three top-level route entries (root, users/:id, wildcard)', () => {
    expect(routes.length).toBe(3);
    expect(routes[0].path).toBe('');
    expect(routes[1].path).toBe('users/:id');
    expect(routes[2].path).toBe('**');
  });
});
