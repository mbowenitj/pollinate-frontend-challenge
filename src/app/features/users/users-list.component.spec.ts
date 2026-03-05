import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UsersListComponent } from './users-list.component';
import { ApiService } from '../../core/services/api.service';
import { provideHttpClient } from '@angular/common/http';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

describe('UsersListComponent', () => {

  let component: UsersListComponent;
  let fixture: ComponentFixture<UsersListComponent>;

  const apiServiceMock = {
    getUsers: jasmine.createSpy().and.returnValue(
      of([
        {
          id: 1,
          name: 'Leanne Graham',
          username: 'leanneg',
          email: 'leanne@test.com',
          phone: '123',
          website: 'test.com',
          address: {
            street: '',
            suite: '',
            city: '',
            zipcode: '',
            geo: { lat: '', lng: '' }
          },
          company: {
            name: '',
            catchPhrase: '',
            bs: ''
          }
        }
      ])
    )
  };

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [
        UsersListComponent,
        RouterTestingModule
      ],
      providers: [
        provideHttpClient(),
        { provide: ApiService, useValue: apiServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UsersListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});