import { Component, Input, Output, EventEmitter, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '@shared/models/product.model';
import { LucideAngularModule, Info, Trash2, Pencil } from 'lucide-angular';
import { TableComponent, TableConfig, TableColumn, TableAction } from '@shared/components';

@Component({
  selector: 'app-products-table',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, TableComponent],
  templateUrl: './products-table.component.html',
  styleUrls: ['./products-table.component.scss'],
})
export class ProductsTableComponent {
  readonly Info = Info;
  readonly Pencil = Pencil;
  readonly Trash2 = Trash2;

  @ViewChild('logoTemplate') logoTemplate!: TemplateRef<any>;
  @ViewChild('dateTemplate') dateTemplate!: TemplateRef<any>;

  @Input() products: Product[] = [];
  @Input() loading = false;
  @Output() productSelected = new EventEmitter<Product>();
  @Output() productEdit = new EventEmitter<Product>();
  @Output() productDelete = new EventEmitter<Product>();

  get tableConfig(): TableConfig {
    return {
      columns: this.tableColumns,
      actions: this.tableActions,
      loading: this.loading,
      emptyMessage: 'No hay productos disponibles',
      showSkeleton: true,
      skeletonRows: 5,
    };
  }

  get tableColumns(): TableColumn[] {
    return [
      {
        key: 'logo',
        label: 'Logo',
        width: '60px',
        align: 'center',
        template: this.logoTemplate,
      },
      {
        key: 'name',
        label: 'Nombre del producto',
        sortable: true,
      },
      {
        key: 'description',
        label: 'Descripción',
        sortable: true,
      },
      {
        key: 'date_release',
        label: 'Fecha de liberación',
        sortable: true,
        align: 'center',
        template: this.dateTemplate,
      },
      {
        key: 'date_revision',
        label: 'Fecha de reestructuración',
        sortable: true,
        align: 'center',
        template: this.dateTemplate,
      },
    ];
  }

  get tableActions(): TableAction[] {
    return [
      {
        key: 'edit',
        label: 'Editar',
        icon: this.Pencil,
        variant: 'primary',
      },
      {
        key: 'delete',
        label: 'Eliminar',
        icon: this.Trash2,
        variant: 'danger',
      },
    ];
  }

  onRowClick(product: Product): void {
    this.productSelected.emit(product);
  }

  onActionClick(event: { action: string; item: Product }): void {
    if (event.action === 'edit') {
      this.productEdit.emit(event.item);
    } else if (event.action === 'delete') {
      this.productDelete.emit(event.item);
    }
  }

  trackByIndex(index: number): number {
    return index;
  }

  isValidImageUrl(url: string): boolean {
    if (!url || typeof url !== 'string') {
      return false;
    }

    // Verificar si es una URL válida
    try {
      new URL(url);
      // Verificar si es una imagen por la extensión
      const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
      const lowerUrl = url.toLowerCase();
      return imageExtensions.some(ext => lowerUrl.includes(ext)) || lowerUrl.includes('data:image');
    } catch {
      return false;
    }
  }

  getInitials(name: string): string {
    if (!name || name.length === 0) {
      return '??';
    }

    const words = name.trim().split(' ');
    if (words.length === 1) {
      return words[0].charAt(0).toUpperCase() + (words[0].charAt(1) || '').toUpperCase();
    }

    return words[0].charAt(0).toUpperCase() + words[words.length - 1].charAt(0).toUpperCase();
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    // El fallback se mostrará automáticamente por el *ngIf
  }
}
