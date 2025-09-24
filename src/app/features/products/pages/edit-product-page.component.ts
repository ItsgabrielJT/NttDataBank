import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ProductFormComponent } from '../components/product-form/product-form.component';
import { ProductService } from '../services/product.service';
import { ProductsStateService } from '../services/products-state.service';
import { Product, ProductUpdateRequest } from '../../../shared/models/product.model';

@Component({
  selector: 'app-edit-product-page',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductFormComponent],
  templateUrl: './edit-product-page.component.html',
  styleUrls: ['./edit-product-page.component.scss'],
})
export class EditProductPageComponent implements OnInit {
  product: Product | null = null;
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private productsStateService = inject(ProductsStateService);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(id);
    }
  }

  loadProduct(id: string): void {
    this.productService.getProduct(id).subscribe({
      next: product => (this.product = product),
      error: () => {
        // Error handling is done in the UI layer
      },
    });
  }

  onProductSubmit(product: ProductUpdateRequest): void {
    if (this.product) {
      this.productsStateService.updateProduct(this.product.id, product);
    }
  }
}
