import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditProductModalComponent } from './edit-product-modal.component';
import { Product, ProductUpdateRequest } from '@shared/models/product.model';

describe('EditProductModalComponent', () => {
  let component: EditProductModalComponent;
  let fixture: ComponentFixture<EditProductModalComponent>;

  const mockProduct: Product = {
    id: '1',
    name: 'Producto A',
    description: 'Descripción del producto A',
    logo: 'https://example.com/logo1.png',
    date_release: '2024-01-01',
    date_revision: '2025-01-01',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditProductModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EditProductModalComponent);
    component = fixture.componentInstance;
    component.product = mockProduct;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit productUpdate when product is updated', () => {
    jest.spyOn(component.productUpdate, 'emit');
    const updateRequest: ProductUpdateRequest = {
      name: 'Updated Product',
      description: 'Updated Description',
      logo: 'https://example.com/updated-logo.png',
      date_release: '2024-02-01',
      date_revision: '2025-02-01',
    };

    component.onProductUpdate(updateRequest);

    expect(component.productUpdate.emit).toHaveBeenCalledWith(updateRequest);
  });

  it('should emit cancel when cancel is clicked', () => {
    jest.spyOn(component.cancel, 'emit');

    component.onCancel();

    expect(component.cancel.emit).toHaveBeenCalled();
  });

  it('should handle null product', () => {
    component.product = null;
    fixture.detectChanges();

    expect(component).toBeTruthy();
  });
});
