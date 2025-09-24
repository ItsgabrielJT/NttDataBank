import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductsTableComponent } from '../components/products-table/products-table.component';
import { ProductsSearchComponent } from '../components/products-search/products-search.component';
import { ProductsPaginationComponent } from '../components/products-pagination/products-pagination.component';
import { ProductsStateService } from '../services/products-state.service';
import { Product } from '@shared/models/product.model';
import { ConfirmationModalComponent, ButtonComponent } from '@shared/components';
import { NotificationService } from '@shared/services';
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
    ConfirmationModalComponent,
    ButtonComponent,
  ],
  templateUrl: './products-page.component.html',
  styleUrls: ['./products-page.component.scss'],
})
export class ProductsPageComponent implements OnInit {
  readonly Plus = Plus;
  private productsState = inject(ProductsStateService);
  private notificationService = inject(NotificationService);

  paginatedProducts$ = this.productsState.paginatedProducts$;
  filteredProducts$ = this.productsState.filteredProducts$;
  loading$ = this.productsState.loading$;

  // Modal de confirmación
  showDeleteModal = false;
  productToDelete: Product | null = null;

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
    void product;
  }

  onProductDelete(product: Product): void {
    this.productToDelete = product;
    this.showDeleteModal = true;
  }

  onDeleteConfirmed(): void {
    if (this.productToDelete) {
      const productName = this.productToDelete.name;
      this.productsState.deleteProduct(this.productToDelete.id);
      this.closeDeleteModal();

      this.notificationService.success(
        'Producto eliminado',
        `El producto "${productName}" ha sido eliminado exitosamente.`
      );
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
}
