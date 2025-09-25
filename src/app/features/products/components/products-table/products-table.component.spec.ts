import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductsTableComponent } from './products-table.component';
import { Product } from '@shared/models/product.model';

describe('ProductsTableComponent', () => {
  let component: ProductsTableComponent;
  let fixture: ComponentFixture<ProductsTableComponent>;

  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Producto A',
      description: 'Descripción del producto A',
      logo: 'https://example.com/logo1.png',
      date_release: '2024-01-01',
      date_revision: '2025-01-01',
    },
    {
      id: '2',
      name: 'Producto B',
      description: 'Descripción del producto B',
      logo: 'https://example.com/logo2.png',
      date_release: '2024-02-01',
      date_revision: '2025-02-01',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsTableComponent);
    component = fixture.componentInstance;
    component.products = mockProducts;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit productSelected when row is clicked', () => {
    jest.spyOn(component.productSelected, 'emit');
    const product = mockProducts[0];

    component.onRowClick(product);

    expect(component.productSelected.emit).toHaveBeenCalledWith(product);
  });

  it('should emit productEdit when edit action is clicked', () => {
    jest.spyOn(component.productEdit, 'emit');
    const product = mockProducts[0];

    component.onActionClick({ action: 'edit', item: product });

    expect(component.productEdit.emit).toHaveBeenCalledWith(product);
  });

  it('should emit productDelete when delete action is clicked', () => {
    jest.spyOn(component.productDelete, 'emit');
    const product = mockProducts[0];

    component.onActionClick({ action: 'delete', item: product });

    expect(component.productDelete.emit).toHaveBeenCalledWith(product);
  });

  it('should return index for trackByIndex', () => {
    const index = 5;
    const result = component.trackByIndex(index);
    expect(result).toBe(index);
  });

  it('should validate image URL correctly', () => {
    expect(component.isValidImageUrl('https://example.com/image.jpg')).toBe(true);
    expect(component.isValidImageUrl('https://example.com/image.png')).toBe(true);
    expect(component.isValidImageUrl('https://example.com/image.gif')).toBe(true);
    expect(component.isValidImageUrl('https://example.com/image.webp')).toBe(true);
    expect(component.isValidImageUrl('https://example.com/image.svg')).toBe(true);
    expect(component.isValidImageUrl('data:image/png;base64,abc123')).toBe(true);
  });

  it('should reject invalid image URLs', () => {
    expect(component.isValidImageUrl('https://example.com/document.pdf')).toBe(false);
    expect(component.isValidImageUrl('not-a-url')).toBe(false);
    expect(component.isValidImageUrl('')).toBe(false);
    expect(component.isValidImageUrl(null as any)).toBe(false);
    expect(component.isValidImageUrl(undefined as any)).toBe(false);
  });

  it('should generate initials correctly for single word', () => {
    expect(component.getInitials('Producto')).toBe('PR');
    expect(component.getInitials('A')).toBe('A');
  });

  it('should generate initials correctly for multiple words', () => {
    expect(component.getInitials('Producto de Prueba')).toBe('PP');
    expect(component.getInitials('Tarjeta de Crédito')).toBe('TC');
  });

  it('should handle empty or invalid names', () => {
    expect(component.getInitials('')).toBe('??');
    expect(component.getInitials('   ')).toBe('');
  });

  it('should hide image on error', () => {
    const mockEvent = {
      target: {
        style: { display: '' },
      },
    } as any;

    component.onImageError(mockEvent);

    expect(mockEvent.target.style.display).toBe('none');
  });

  it('should have correct table configuration', () => {
    const config = component.tableConfig;
    expect(config.columns).toBeDefined();
    expect(config.actions).toBeDefined();
    expect(config.emptyMessage).toBe('No hay productos disponibles');
  });

  it('should have correct table columns', () => {
    const columns = component.tableColumns;
    expect(columns.length).toBe(5);
    expect(columns[0].key).toBe('logo');
    expect(columns[1].key).toBe('name');
    expect(columns[2].key).toBe('description');
    expect(columns[3].key).toBe('date_release');
    expect(columns[4].key).toBe('date_revision');
  });

  it('should have correct table actions', () => {
    const actions = component.tableActions;
    expect(actions.length).toBe(2);
    expect(actions[0].key).toBe('edit');
    expect(actions[1].key).toBe('delete');
  });
});
