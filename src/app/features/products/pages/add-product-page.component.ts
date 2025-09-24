import { Component, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { LucideAngularModule, ArrowLeft } from 'lucide-angular';
import { ProductFormComponent } from '../components/product-form/product-form.component';
import { ProductCreateRequest, ProductUpdateRequest } from '@shared/models/product.model';
import { ProductsStateService } from '../services/products-state.service';
import { NotificationService } from '@shared/services/notification.service';
import { ButtonComponent } from '@shared/components/button/button.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-add-product-page',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule, ProductFormComponent, ButtonComponent],
  templateUrl: './add-product-page.component.html',
  styleUrls: ['./add-product-page.component.scss'],
})
export class AddProductPageComponent implements OnDestroy {
  readonly ArrowLeft = ArrowLeft;
  private stateSubscription?: Subscription;

  @ViewChild(ProductFormComponent) productForm!: ProductFormComponent;

  constructor(
    private productsState: ProductsStateService,
    private router: Router,
    private notificationService: NotificationService
  ) {}

  ngOnDestroy(): void {
    if (this.stateSubscription) {
      this.stateSubscription.unsubscribe();
    }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  onProductSubmit(product: ProductCreateRequest | ProductUpdateRequest): void {
    if ('id' in product) {
      if (this.stateSubscription) {
        this.stateSubscription.unsubscribe();
      }

      this.productsState.addProduct(product as ProductCreateRequest);

      this.stateSubscription = this.productsState.state$.subscribe(state => {
        if (!state.loading && !state.error) {
          this.notificationService.success(
            'Producto creado',
            `El producto "${product.name}" ha sido creado exitosamente.`
          );
          this.router.navigate(['/products']);
          this.stateSubscription?.unsubscribe();
        } else if (state.error && !state.loading) {
          this.notificationService.error('Error al crear producto', state.error);
          this.productForm.resetSubmittingState();
          this.stateSubscription?.unsubscribe();
        }
      });
    }
  }
}
