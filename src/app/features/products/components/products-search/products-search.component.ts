import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchInputComponent } from '@shared/components/search-input/search-input.component';

@Component({
  selector: 'app-products-search',
  standalone: true,
  imports: [CommonModule, SearchInputComponent],
  templateUrl: './products-search.component.html',
  styleUrls: ['./products-search.component.scss'],
})
export class ProductsSearchComponent {
  @Output() searchChange = new EventEmitter<string>();

  onSearchChange(searchTerm: string): void {
    this.searchChange.emit(searchTerm);
  }
}
