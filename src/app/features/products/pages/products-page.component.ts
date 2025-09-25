import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductsTableComponent } from '../components/products-table/products-table.component';
import { ProductsSearchComponent } from '../components/products-search/products-search.component';
import { ProductsPaginationComponent } from '../components/products-pagination/products-pagination.component';
import { EditProductModalComponent } from '../components/edit-product-modal/edit-product-modal.component';
import { ProductsStateService } from '../services/products-state.service';
import { ProductService } from '../services/product.service';
import { Product, ProductUpdateRequest } from '@shared/models/product.model';
import { ConfirmationModalComponent } from '@shared/components/confirmation-modal/confirmation-modal.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { NotificationService } from '@shared/services/notification.service';
import { Plus } from 'lucide-angular';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ProductsTableComponent,
    ProductsSearchComponent,
    ProductsPaginationComponent,
    EditProductModalComponent,
    ConfirmationModalComponent,
    ButtonComponent,
  ],
  templateUrl: './products-page.component.html',
  styleUrls: ['./products-page.component.scss'],
})
export class ProductsPageComponent implements OnInit {
  readonly Plus = Plus;
  private productsState = inject(ProductsStateService);
  private productService = inject(ProductService);
  private notificationService = inject(NotificationService);

  paginatedProducts$ = this.productsState.paginatedProducts$;
  filteredProducts$ = this.productsState.filteredProducts$;

  // Modal de confirmación
  showDeleteModal = false;
  productToDelete: Product | null = null;

  // Modal de edición
  showEditModal = false;
  productToEdit: Product | null = null;

  ngOnInit(): void {
    this.productsState.loadProducts();
  }

  onSearchChange(searchTerm: string): void {
    this.productsState.setSearchTerm(searchTerm);
  }

  onPageChange(page: number): void {
    this.productsState.setCurrentPage(page);
  }

  onItemsPerPageChange(itemsPerPage: number): void {
    this.productsState.setItemsPerPage(itemsPerPage);
  }

  onProductEdit(product: Product): void {
    this.productToEdit = product;
    this.showEditModal = true;
  }

  onProductDelete(product: Product): void {
    this.productToDelete = product;
    this.showDeleteModal = true;
  }

  onDeleteConfirmed(): void {
    if (this.productToDelete) {
      const productName = this.productToDelete.name;
      const productId = this.productToDelete.id;

      this.productsState.deleteProduct(productId).subscribe({
        next: result => {
          if (result.success) {
            this.notificationService.success(
              'Producto eliminado',
              `El producto "${productName}" ha sido eliminado exitosamente.`
            );
            this.closeDeleteModal();
          }
          // Los errores se manejan automáticamente por el interceptor
        },
      });
    }
  }

  onDeleteCancelled(): void {
    this.closeDeleteModal();
  }

  private closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.productToDelete = null;
  }

  onProductSelected(product: Product): void {
    void product;
  }

  onProductUpdate(productUpdate: ProductUpdateRequest): void {
    if (this.productToEdit) {
      const productName = this.productToEdit.name;

      this.productsState.updateProduct(this.productToEdit.id, productUpdate).subscribe({
        next: result => {
          if (result.success) {
            this.notificationService.success(
              'Producto actualizado',
              `El producto "${productName}" ha sido actualizado exitosamente.`
            );
            this.closeEditModal();
          }
          // Los errores se manejan automáticamente por el interceptor
        },
      });
    }
  }

  onEditCancel(): void {
    this.closeEditModal();
  }

  private closeEditModal(): void {
    this.showEditModal = false;
    this.productToEdit = null;
  }
}
