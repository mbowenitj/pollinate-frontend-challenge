import {
  Component,
  ChangeDetectionStrategy,
  inject,
  Output,
  EventEmitter
} from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../core/services/state.service';
import { Todo } from '../../../core/models/todo.model';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-add-todo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FontAwesomeModule],
  templateUrl: './add-todo.component.html',
  styleUrls: ['./add-todo.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddTodoComponent {
  private readonly fb = inject(FormBuilder);
  private readonly state = inject(AppStateService);
  
  @Output() todoAdded = new EventEmitter<void>();

  // Icons
  faPlus = faPlus;

  readonly form = this.fb.group({
    title: ['', Validators.required]
  });

  submit(): void {
    if (this.form.invalid) return;

    const user = this.state.selectedUser$();
    if (!user) return;

    const newTodo: Todo = {
      id: Date.now(),
      userId: user.id,
      title: this.form.value.title!,
      completed: false
    };

    this.state.addTodo(newTodo);
    this.todoAdded.emit();
    this.form.reset();
  }
}