import {
  Component,
  ChangeDetectionStrategy,
  inject,
  OnInit,
  computed,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { AppStateService } from '../../core/services/state.service';
import { User } from '../../core/models/user.model';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { 
  faUsers,
  faSpinner,
  faExclamationCircle,
  faArrowRight,
  faUserCircle,
  faIdCard,
  faUserTag,
  faAngleDoubleLeft,
  faAngleDoubleRight,
  faAngleLeft,
  faAngleRight
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersListComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);
  private readonly state = inject(AppStateService);

  // Icons
  faUsers = faUsers;
  faSpinner = faSpinner;
  faExclamationCircle = faExclamationCircle;
  faArrowRight = faArrowRight;
  faUserCircle = faUserCircle;
  faIdCard = faIdCard;
  faUserTag = faUserTag;
  faAngleDoubleLeft = faAngleDoubleLeft;
  faAngleDoubleRight = faAngleDoubleRight;
  faAngleLeft = faAngleLeft;
  faAngleRight = faAngleRight;

  // Pagination
  userCurrentPage = signal(1);
  userPageSize = 10;
  maxVisiblePages = 5;

  // Signals from state
  readonly users = this.state.users$;
  readonly loading = this.state.loadingUsers$;
  readonly error = this.state.error$;

  // Paginated users
  readonly paginatedUsers = computed(() => {
    const start = (this.userCurrentPage() - 1) * this.userPageSize;
    const end = start + this.userPageSize;
    return this.users().slice(start, end);
  });

  // Computed values
  readonly totalUsers = computed(() => this.users().length);
  readonly userTotalPages = computed(() => Math.ceil(this.users().length / this.userPageSize));
  readonly userStartIndex = computed(() => (this.userCurrentPage() - 1) * this.userPageSize + 1);
  readonly userEndIndex = computed(() => Math.min(this.userCurrentPage() * this.userPageSize, this.users().length));
  
  readonly userVisiblePages = computed(() => {
    const total = this.userTotalPages();
    const current = this.userCurrentPage();
    const maxVisible = this.maxVisiblePages;
    
    if (total <= maxVisible) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    
    let start = Math.max(1, current - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;
    
    if (end > total) {
      end = total;
      start = total - maxVisible + 1;
    }
    
    if (start < 1) {
      start = 1;
      end = maxVisible;
    }
    
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  });

  ngOnInit(): void {
    this.loadUsers();
  }

  private loadUsers(): void {
    this.state.setLoadingUsers(true);

    this.api.getUsers().subscribe({
      next: (users: User[]) => {
        this.state.setUsers(users);
        this.state.setLoadingUsers(false);
        this.userCurrentPage.set(1);
      },
      error: () => {
        this.state.setError('Failed to load users');
        this.state.setLoadingUsers(false);
      }
    });
  }

  goToUser(id: number): void {
    this.state.selectUser(id);
    this.router.navigate(['/users', id]);
  }

  onUserPageChange(page: number): void {
    if (page >= 1 && page <= this.userTotalPages()) {
      this.userCurrentPage.set(page);
    }
  }

  trackById(_: number, item: User): number {
    return item.id;
  }
}