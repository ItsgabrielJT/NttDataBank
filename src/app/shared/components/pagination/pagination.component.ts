import { Component, Input, Output, EventEmitter, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface PaginationConfig {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  itemsPerPageOptions?: number[];
  showItemsPerPage?: boolean;
  showPageInfo?: boolean;
  maxVisiblePages?: number;
}

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
})
export class PaginationComponent {
  private _config = signal<PaginationConfig>({
    totalItems: 0,
    itemsPerPage: 10,
    currentPage: 1,
    itemsPerPageOptions: [5, 10, 20, 50],
    showItemsPerPage: true,
    showPageInfo: true,
    maxVisiblePages: 5,
  });

  @Input() set config(value: PaginationConfig) {
    this._config.set(value);
  }
  get config(): PaginationConfig {
    return this._config();
  }

  @Output() pageChange = new EventEmitter<number>();
  @Output() itemsPerPageChange = new EventEmitter<number>();

  readonly totalPages = computed(() => {
    return Math.ceil(this.config.totalItems / this.config.itemsPerPage);
  });

  readonly startItem = computed(() => {
    return (this.config.currentPage - 1) * this.config.itemsPerPage + 1;
  });

  readonly endItem = computed(() => {
    return Math.min(this.config.currentPage * this.config.itemsPerPage, this.config.totalItems);
  });

  readonly pageNumbers = computed(() => {
    const pages: number[] = [];
    const maxVisible = this.config.maxVisiblePages || 5;
    let start = Math.max(1, this.config.currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(this.totalPages(), start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  });

  readonly hasPages = computed(() => {
    return this.totalPages() > 1;
  });

  onItemsPerPageChange(): void {
    this.itemsPerPageChange.emit(this.config.itemsPerPage);
    this.goToPage(1);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages() && page !== this.config.currentPage) {
      this.pageChange.emit(page);
    }
  }

  goToPreviousPage(): void {
    if (this.config.currentPage > 1) {
      this.goToPage(this.config.currentPage - 1);
    }
  }

  goToNextPage(): void {
    if (this.config.currentPage < this.totalPages()) {
      this.goToPage(this.config.currentPage + 1);
    }
  }

  isPageActive(page: number): boolean {
    return page === this.config.currentPage;
  }

  isPreviousDisabled(): boolean {
    return this.config.currentPage === 1;
  }

  isNextDisabled(): boolean {
    return this.config.currentPage === this.totalPages();
  }
}
