import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginationComponent } from './pagination.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

describe('PaginationComponent', () => {
  let component: PaginationComponent;
  let fixture: ComponentFixture<PaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationComponent, FontAwesomeModule]
    }).compileComponents();

    fixture = TestBed.createComponent(PaginationComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not display pagination when totalPages <= 1', () => {
    component.totalItems = 5;
    component.pageSize = 10;
    fixture.detectChanges();
    const paginationElement = fixture.nativeElement.querySelector('.pagination-container');
    expect(paginationElement).toBeFalsy();
  });

  it('should display pagination when totalPages > 1', () => {
    component.totalItems = 25;
    component.pageSize = 10;
    fixture.detectChanges();
    const paginationElement = fixture.nativeElement.querySelector('.pagination-container');
    expect(paginationElement).toBeTruthy();
    expect(component.totalPages).toBe(3);
  });

  it('should calculate correct start and end indices', () => {
    component.totalItems = 25;
    component.pageSize = 10;
    component.currentPage = 2;
    expect(component.startIndex).toBe(11);
    expect(component.endIndex).toBe(20);
  });

  it('should determine first and last page correctly', () => {
    component.totalItems = 25;
    component.pageSize = 10;
    component.currentPage = 1;
    expect(component.isFirstPage).toBeTrue();
    expect(component.isLastPage).toBeFalse();

    component.currentPage = 3;
    expect(component.isFirstPage).toBeFalse();
    expect(component.isLastPage).toBeTrue();
  });

  it('should generate correct visible pages at different positions', () => {
    component.totalItems = 100; // 10 pages
    component.pageSize = 10;
    component.maxVisiblePages = 5;
    
    component.currentPage = 1;
    expect(component.visiblePages).toEqual([1, 2, 3, 4, 5]);

    component.currentPage = 2;
    expect(component.visiblePages).toEqual([1, 2, 3, 4, 5]);
    
    component.currentPage = 3;
    expect(component.visiblePages).toEqual([1, 2, 3, 4, 5]);
    
    component.currentPage = 4;
    expect(component.visiblePages).toEqual([2, 3, 4, 5, 6]);
    
    component.currentPage = 5;
    expect(component.visiblePages).toEqual([3, 4, 5, 6, 7]);
    
    component.currentPage = 6;
    expect(component.visiblePages).toEqual([4, 5, 6, 7, 8]);
    
    component.currentPage = 7;
    expect(component.visiblePages).toEqual([5, 6, 7, 8, 9]);
    
    component.currentPage = 8;
    expect(component.visiblePages).toEqual([6, 7, 8, 9, 10]);
    
    component.currentPage = 9;
    expect(component.visiblePages).toEqual([6, 7, 8, 9, 10]);
    
    component.currentPage = 10;
    expect(component.visiblePages).toEqual([6, 7, 8, 9, 10]);
  });

  it('should emit page change when clicking page number', () => {
    spyOn(component.onPageChange, 'emit');
    component.totalItems = 25;
    component.pageSize = 10;
    component.onPageClick(2);
    expect(component.onPageChange.emit).toHaveBeenCalledWith(2);
  });

  it('should not emit page change for invalid page numbers', () => {
    spyOn(component.onPageChange, 'emit');
    component.totalItems = 25;
    component.pageSize = 10;
    component.onPageClick(0);
    component.onPageClick(4);
    expect(component.onPageChange.emit).not.toHaveBeenCalled();
  });

  it('should disable first/prev buttons on first page', () => {
    component.totalItems = 25;
    component.pageSize = 10;
    component.currentPage = 1;
    fixture.detectChanges();
    const buttons = fixture.nativeElement.querySelectorAll('.pagination-button');
    expect(buttons[0].disabled).toBeTrue();
    expect(buttons[1].disabled).toBeTrue();
  });

  it('should disable next/last buttons on last page', () => {
    component.totalItems = 25;
    component.pageSize = 10;
    component.currentPage = 3;
    fixture.detectChanges();
    const buttons = fixture.nativeElement.querySelectorAll('.pagination-button');
    expect(buttons[buttons.length - 2].disabled).toBeTrue();
    expect(buttons[buttons.length - 1].disabled).toBeTrue();
  });

  it('should show page info when showInfo is true', () => {
    component.totalItems = 25;
    component.pageSize = 10;
    component.showInfo = true;
    component.currentPage = 2;
    fixture.detectChanges();
    const infoElement = fixture.nativeElement.querySelector('.pagination-info');
    expect(infoElement).toBeTruthy();
    expect(infoElement.textContent).toContain('Showing 11 - 20 of 25 items');
  });

  it('should hide page info when showInfo is false', () => {
    component.totalItems = 25;
    component.pageSize = 10;
    component.showInfo = false;
    fixture.detectChanges();
    const infoElement = fixture.nativeElement.querySelector('.pagination-info');
    expect(infoElement).toBeFalsy();
  });

  it('should highlight active page', () => {
    component.totalItems = 25;
    component.pageSize = 10;
    component.currentPage = 2;
    fixture.detectChanges();
    const activePage = fixture.nativeElement.querySelector('.page-number.active');
    expect(activePage).toBeTruthy();
    expect(activePage.textContent.trim()).toBe('2');
  });
});