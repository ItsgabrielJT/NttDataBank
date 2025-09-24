import { Component, Input, Output, EventEmitter, OnChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LucideAngularModule, Info, Calendar, X, Save } from 'lucide-angular';
import { Product, ProductCreateRequest, ProductUpdateRequest } from '@shared/models/product.model';
import { ProductService } from '@features/products/services/product.service';
import { uniqueProductIdValidator } from '@features/products/validators/unique-product-id.validator';
import { productRevisionDateValidator } from '@features/products/validators/product-revision-date.validator';
import { futureDateValidator } from '@shared/validators/common/future-date.validator';
import { urlValidator } from '@shared/validators/common/url.validator';
import {
  InputComponent,
  TextareaComponent,
  DatePickerComponent,
  ButtonComponent,
} from '@shared/components';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    InputComponent,
    TextareaComponent,
    DatePickerComponent,
    ButtonComponent,
  ],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnChanges {
  readonly Info = Info;
  readonly Calendar = Calendar;
  readonly X = X;
  readonly Save = Save;

  @Input() product: Product | null = null;
  @Input() isEditMode = false;
  @Output() productSubmit = new EventEmitter<ProductCreateRequest | ProductUpdateRequest>();
  @Output() cancel = new EventEmitter<void>();

  productForm: FormGroup;
  isSubmitting = false;
  private productService = inject(ProductService);

  constructor(
    private formBuilder: FormBuilder,
    private router: Router
  ) {
    const today = new Date().toISOString().split('T')[0];

    this.productForm = this.formBuilder.group({
      id: [
        '',
        [Validators.required, Validators.minLength(3), Validators.maxLength(10)],
        [], // No validación asíncrona inicial
      ],
      name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
      logo: ['', [Validators.required, urlValidator()]],
      date_release: [today, [Validators.required, futureDateValidator()]],
      date_revision: ['', [Validators.required, productRevisionDateValidator()]],
    });
    this.productForm.get('date_release')?.valueChanges.subscribe(releaseDate => {
      if (releaseDate) {
        const revisionDate = new Date(releaseDate);
        revisionDate.setFullYear(revisionDate.getFullYear() + 1);
        this.productForm.get('date_revision')?.setValue(revisionDate.toISOString().split('T')[0]);
        this.productForm.get('date_revision')?.updateValueAndValidity();
      }
    });

    this.productForm.get('date_release')?.valueChanges.subscribe(() => {
      this.productForm.get('date_revision')?.updateValueAndValidity();
    });
  }

  ngOnChanges(): void {
    if (this.product) {
      this.productForm.patchValue(this.product);
      this.productForm.get('id')?.clearAsyncValidators();

      // En modo edición, deshabilitar el campo ID
      if (this.isEditMode) {
        this.productForm.get('id')?.disable();
      } else {
        this.productForm.get('id')?.enable();
      }
    } else {
      this.productForm.reset();
      const today = new Date().toISOString().split('T')[0];
      this.productForm.patchValue({
        date_release: today,
      });
      // No agregar validación asíncrona aquí
      this.productForm.get('id')?.enable();
    }
  }

  onSubmit(): void {
    if (this.productForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;

      // Enviar directamente - el servidor manejará la validación de ID duplicado
      this.submitForm();
    }
  }

  private submitForm(): void {
    const formValue = this.productForm.value;

    if (this.product) {
      const { id: _id, ...updateData } = formValue;
      this.productSubmit.emit(updateData as ProductUpdateRequest);
    } else {
      this.productSubmit.emit(formValue as ProductCreateRequest);
    }
  }

  // Método público para resetear el estado de envío (llamado desde el componente padre)
  resetSubmittingState(): void {
    this.isSubmitting = false;
  }

  onCancel(): void {
    if (this.isEditMode) {
      this.cancel.emit();
    } else {
      this.router.navigate(['/products']);
    }
  }

  getFieldError(fieldName: string): string {
    const field = this.productForm.get(fieldName);
    if (!field?.errors || !field.touched) {
      return '';
    }

    return this.getErrorMessage(fieldName, field.errors);
  }

  private getErrorMessage(fieldName: string, errors: any): string {
    const errorMessages: { [key: string]: string } = {
      required: `${this.getFieldLabel(fieldName)} es requerido`,
      minlength: `${this.getFieldLabel(fieldName)} debe tener al menos ${errors['minlength']?.requiredLength || 0} caracteres`,
      maxlength: `${this.getFieldLabel(fieldName)} no puede tener más de ${errors['maxlength']?.requiredLength || 0} caracteres`,
      idExists: 'Este ID ya existe, por favor elige otro',
      networkError: 'Error de conexión. Verifica tu conexión a internet e inténtalo de nuevo.',
      pastDate: 'La fecha debe ser igual o mayor a la fecha actual',
      revisionDateInvalid:
        'La fecha de revisión debe ser al menos un año posterior a la fecha de liberación',
      invalidUrl: 'Debe ser una URL válida (debe empezar con http:// o https://)',
    };

    for (const errorKey of Object.keys(errors)) {
      if (errorMessages[errorKey]) {
        return errorMessages[errorKey];
      }
    }

    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      id: 'ID',
      name: 'Nombre',
      description: 'Descripción',
      logo: 'Logo',
      date_release: 'Fecha de liberación',
      date_revision: 'Fecha de revisión',
    };
    return labels[fieldName] || fieldName;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.productForm.get(fieldName);
    return !!(field?.invalid && field.touched);
  }

  onFieldChange(fieldName: string): void {
    const field = this.productForm.get(fieldName);
    if (field) {
      field.updateValueAndValidity();
      if (fieldName === 'date_release') {
        this.productForm.get('date_revision')?.updateValueAndValidity();
      }
    }
  }
  getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  }
  getMinRevisionDate(): string {
    const releaseDate = this.productForm.get('date_release')?.value;
    if (releaseDate) {
      const date = new Date(releaseDate);
      date.setFullYear(date.getFullYear() + 1);
      return date.toISOString().split('T')[0];
    }
    const today = new Date();
    today.setFullYear(today.getFullYear() + 1);
    return today.toISOString().split('T')[0];
  }
}
