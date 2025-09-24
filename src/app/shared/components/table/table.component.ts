import { Component, Input, Output, EventEmitter, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  template?: TemplateRef<any>;
}

export interface TableAction {
  key: string;
  label: string;
  icon?: any;
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'info';
  disabled?: boolean;
}

export interface TableConfig {
  columns: TableColumn[];
  actions?: TableAction[];
  loading?: boolean;
  emptyMessage?: string;
  showSkeleton?: boolean;
  skeletonRows?: number;
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
})
export class TableComponent {
  @Input() config: TableConfig = {
    columns: [],
    actions: [],
    loading: false,
    emptyMessage: 'No hay datos disponibles',
    showSkeleton: true,
    skeletonRows: 5,
  };

  @Input() data: any[] = [];

  @Output() rowClick = new EventEmitter<any>();
  @Output() actionClick = new EventEmitter<{ action: string; item: any }>();
  @Output() sortChange = new EventEmitter<{ column: string; direction: 'asc' | 'desc' }>();

  currentSort: { column: string; direction: 'asc' | 'desc' } | null = null;

  get hasData(): boolean {
    return this.data && this.data.length > 0;
  }

  get hasActions(): boolean {
    return Array.isArray(this.config.actions) && this.config.actions.length > 0;
  }

  get skeletonItems(): number[] {
    return Array(this.config.skeletonRows || 5).fill(0);
  }

  onRowClick(item: any): void {
    this.rowClick.emit(item);
  }

  onActionClick(action: TableAction, item: any, event: Event): void {
    event.stopPropagation();
    if (!action.disabled) {
      this.actionClick.emit({ action: action.key, item });
    }
  }

  onSort(column: TableColumn): void {
    if (!column.sortable) return;

    let direction: 'asc' | 'desc' = 'asc';

    if (this.currentSort?.column === column.key) {
      direction = this.currentSort.direction === 'asc' ? 'desc' : 'asc';
    }

    this.currentSort = { column: column.key, direction };
    this.sortChange.emit(this.currentSort);
  }

  getSortIcon(column: TableColumn): string {
    if (!column.sortable || this.currentSort?.column !== column.key) {
      return '';
    }
    return this.currentSort.direction === 'asc' ? '↑' : '↓';
  }

  getColumnClasses(column: TableColumn): string {
    const classes = ['table-header-cell'];

    if (column.sortable) classes.push('table-header-sortable');
    if (column.align) classes.push(`table-header-${column.align}`);

    return classes.join(' ');
  }

  getCellClasses(column: TableColumn): string {
    const classes = ['table-cell'];

    if (column.align) classes.push(`table-cell-${column.align}`);

    return classes.join(' ');
  }

  getActionClasses(action: TableAction): string {
    const classes = ['table-action-btn', `table-action-${action.variant || 'secondary'}`];

    if (action.disabled) classes.push('table-action-disabled');

    return classes.join(' ');
  }

  trackByIndex(index: number): number {
    return index;
  }
}
