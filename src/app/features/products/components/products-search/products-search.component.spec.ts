import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductsSearchComponent } from './products-search.component';

describe('ProductsSearchComponent', () => {
  let component: ProductsSearchComponent;
  let fixture: ComponentFixture<ProductsSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsSearchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit searchChange when search term changes', () => {
    jest.spyOn(component.searchChange, 'emit');
    const searchTerm = 'test search';

    component.onSearchChange(searchTerm);

    expect(component.searchChange.emit).toHaveBeenCalledWith(searchTerm);
  });

  it('should emit searchChange with empty string when search is cleared', () => {
    jest.spyOn(component.searchChange, 'emit');

    component.onSearchChange('');

    expect(component.searchChange.emit).toHaveBeenCalledWith('');
  });
});
