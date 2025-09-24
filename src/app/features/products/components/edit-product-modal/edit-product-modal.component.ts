import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product, ProductUpdateRequest } from '@shared/models/product.model';
import { ProductFormComponent } from '../product-form/product-form.component';

@Component({
  selector: 'app-edit-product-modal',
  standalone: true,
  imports: [CommonModule, ProductFormComponent],
  templateUrl: './edit-product-modal.component.html',
  styleUrls: ['./edit-product-modal.component.scss'],
})
export class EditProductModalComponent {
  @Input() isOpen = false;
  @Input() product: Product | null = null;
  @Input() isUpdating = false;
  @Output() productUpdate = new EventEmitter<ProductUpdateRequest>();
  @Output() cancel = new EventEmitter<void>();

  onProductUpdate(productUpdate: ProductUpdateRequest): void {
    this.productUpdate.emit(productUpdate);
  }

  onCancel(): void {
    if (!this.isUpdating) {
      this.cancel.emit();
    }
  }

  onOverlayClick(): void {
    this.onCancel();
  }

  onModalClick(event: Event): void {
    event.stopPropagation();
  }
}
