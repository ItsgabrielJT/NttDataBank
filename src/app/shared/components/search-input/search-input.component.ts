import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Search, X } from 'lucide-angular';

@Component({
  selector: 'app-search-input',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './search-input.component.html',
  styleUrls: ['./search-input.component.scss'],
})
export class SearchInputComponent {
  readonly Search = Search;
  readonly X = X;

  @Input() placeholder = 'Buscar...';
  @Input() value = '';
  @Input() disabled = false;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() showClearButton = true;
  @Input() debounceTime = 300;

  @Output() searchChange = new EventEmitter<string>();
  @Output() clear = new EventEmitter<void>();

  private debounceTimer: any;

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;

    // Debounce the search
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.searchChange.emit(this.value);
    }, this.debounceTime);
  }

  onClear(): void {
    this.value = '';
    this.searchChange.emit('');
    this.clear.emit();
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      // Emit immediately on Enter
      clearTimeout(this.debounceTimer);
      this.searchChange.emit(this.value);
    }
  }

  get hasValue(): boolean {
    return !!(this.value && this.value.trim().length > 0);
  }

  get inputClasses(): string {
    const classes = ['search-input', `search-input-${this.size}`];

    if (this.disabled) classes.push('search-input-disabled');
    if (this.hasValue) classes.push('search-input-has-value');

    return classes.join(' ');
  }
}
