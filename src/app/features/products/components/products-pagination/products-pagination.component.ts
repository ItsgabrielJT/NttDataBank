import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PaginationComponent,
  PaginationConfig,
} from '@shared/components/pagination/pagination.component';

@Component({
  selector: 'app-products-pagination',
  standalone: true,
  imports: [CommonModule, PaginationComponent],
  templateUrl: './products-pagination.component.html',
  styleUrls: ['./products-pagination.component.scss'],
})
export class ProductsPaginationComponent {
  @Input() totalItems = 0;
  @Input() itemsPerPage = 5;
  @Input() currentPage = 1;
  @Output() pageChange = new EventEmitter<number>();
  @Output() itemsPerPageChange = new EventEmitter<number>();

  get paginationConfig(): PaginationConfig {
    return {
      totalItems: this.totalItems,
      itemsPerPage: this.itemsPerPage,
      currentPage: this.currentPage,
      itemsPerPageOptions: [5, 10, 20, 50],
      showItemsPerPage: true,
      showPageInfo: true,
      maxVisiblePages: 5,
    };
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.pageChange.emit(page);
  }

  onItemsPerPageChange(itemsPerPage: number): void {
    this.itemsPerPage = itemsPerPage;
    this.itemsPerPageChange.emit(itemsPerPage);
  }
}
