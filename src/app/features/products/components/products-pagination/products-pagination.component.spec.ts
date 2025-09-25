import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductsPaginationComponent } from './products-pagination.component';

describe('ProductsPaginationComponent', () => {
  let component: ProductsPaginationComponent;
  let fixture: ComponentFixture<ProductsPaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsPaginationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsPaginationComponent);
    component = fixture.componentInstance;
    component.totalItems = 25;
    component.currentPage = 1;
    component.itemsPerPage = 5;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit pageChange when page is changed', () => {
    jest.spyOn(component.pageChange, 'emit');
    const newPage = 2;

    component.onPageChange(newPage);

    expect(component.pageChange.emit).toHaveBeenCalledWith(newPage);
    expect(component.currentPage).toBe(newPage);
  });

  it('should emit itemsPerPageChange when items per page is changed', () => {
    jest.spyOn(component.itemsPerPageChange, 'emit');
    const newItemsPerPage = 10;

    component.onItemsPerPageChange(newItemsPerPage);

    expect(component.itemsPerPageChange.emit).toHaveBeenCalledWith(newItemsPerPage);
    expect(component.itemsPerPage).toBe(newItemsPerPage);
  });

  it('should have correct pagination config', () => {
    component.totalItems = 25;
    component.itemsPerPage = 5;
    component.currentPage = 1;

    const config = component.paginationConfig;
    expect(config.totalItems).toBe(25);
    expect(config.itemsPerPage).toBe(5);
    expect(config.currentPage).toBe(1);
    expect(config.itemsPerPageOptions).toEqual([5, 10, 20, 50]);
    expect(config.showItemsPerPage).toBe(true);
    expect(config.showPageInfo).toBe(true);
    expect(config.maxVisiblePages).toBe(5);
  });

  it('should update currentPage when onPageChange is called', () => {
    component.currentPage = 1;
    component.onPageChange(3);
    expect(component.currentPage).toBe(3);
  });

  it('should update itemsPerPage when onItemsPerPageChange is called', () => {
    component.itemsPerPage = 5;
    component.onItemsPerPageChange(20);
    expect(component.itemsPerPage).toBe(20);
  });
});
