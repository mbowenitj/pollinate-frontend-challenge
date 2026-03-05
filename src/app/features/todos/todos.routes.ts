import { Routes } from '@angular/router';
import { UserTodosComponent } from './user-todo/user-todos.component';

export const TODOS_ROUTES: Routes = [
  {
    path: '',
    component: UserTodosComponent
  }
];