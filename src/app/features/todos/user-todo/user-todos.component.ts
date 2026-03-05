import {
  Component,
  ChangeDetectionStrategy,
  inject,
  OnInit,
  computed,
  signal
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { Todo } from '../../../core/models/todo.model';
import { AppStateService } from '../../../core/services/state.service';
import { AddTodoComponent } from '../add-todo/add-todo.component';
import { PaginationComponent } from '../../../shared/ui/pagination/pagination.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { 
  faArrowLeft, 
  faEnvelope, 
  faBuilding, 
  faCheckCircle, 
  faCircle, 
  faSpinner,
  faExclamationCircle,
  faTasks,
  faCheckSquare,
  faSquare,
  faUser
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-user-todos',
  standalone: true,
  imports: [CommonModule, AddTodoComponent, FontAwesomeModule, PaginationComponent],
  templateUrl: './user-todos.component.html',
  styleUrls: ['./user-todos.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserTodosComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);
  private readonly state = inject(AppStateService);

  // Icons
  faArrowLeft = faArrowLeft;
  faEnvelope = faEnvelope;
  faBuilding = faBuilding;
  faCheckCircle = faCheckCircle;
  faCircle = faCircle;
  faSpinner = faSpinner;
  faExclamationCircle = faExclamationCircle;
  faTasks = faTasks;
  faCheckSquare = faCheckSquare;
  faSquare = faSquare;
  faUser = faUser;

  // Pagination
  currentPage = signal(1);
  pageSize = 10;

  // Signals from state
  readonly todos = this.state.todosForSelectedUser$;
  readonly loading = this.state.loadingTodos$;
  readonly error = this.state.error$;
  readonly selectedUser = this.state.selectedUser$;

  // Paginated todos
  readonly paginatedTodos = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.todos().slice(start, end);
  });

  // Computed values
  readonly completedCount = computed(() => 
    this.todos().filter(t => t.completed).length
  );

  readonly remainingCount = computed(() => 
    this.todos().filter(t => !t.completed).length
  );

  readonly totalCount = computed(() => 
    this.todos().length
  );

  readonly totalPages = computed(() => 
    Math.ceil(this.todos().length / this.pageSize)
  );

  readonly startIndex = computed(() => 
    (this.currentPage() - 1) * this.pageSize + 1
  );

  readonly endIndex = computed(() => 
    Math.min(this.currentPage() * this.pageSize, this.todos().length)
  );

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (isNaN(id)) {
      this.router.navigate(['/']);
      return;
    }
    this.state.selectUser(id);
    this.loadTodos();
  }

  private loadTodos(): void {
    this.state.setLoadingTodos(true);

    this.api.getTodos().subscribe({
      next: (todos: Todo[]) => {
        this.state.setTodos(todos);
        this.state.setLoadingTodos(false);
        this.currentPage.set(1);
      },
      error: (err) => {
        this.state.setError('Failed to load todos');
        this.state.setLoadingTodos(false);
        console.error('Error loading todos:', err);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  toggleTodo(todo: Todo): void {
    const updatedTodo = { ...todo, completed: !todo.completed };
    this.state.updateTodo(updatedTodo);
  }

  onTodoAdded(): void {
    this.onPageChange(this.totalPages());
  }

  onPageChange(page: number): void {
    this.currentPage.set(page);
    setTimeout(() => {
      document.querySelector('.todos-list')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  }

  trackById(_: number, item: Todo): number {
    return item.id;
  }
}