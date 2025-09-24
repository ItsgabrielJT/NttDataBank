import { Component, Input, Output, EventEmitter, computed, signal } from '@angular/core';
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

  private _value = signal('');
  private _disabled = signal(false);

  @Input() placeholder = 'Buscar...';
  @Input() set value(val: string) {
    this._value.set(val);
  }
  get value(): string {
    return this._value();
  }
  @Input() set disabled(val: boolean) {
    this._disabled.set(val);
  }
  get disabled(): boolean {
    return this._disabled();
  }
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() showClearButton = true;
  @Input() debounceTime = 300;

  @Output() searchChange = new EventEmitter<string>();
  @Output() clear = new EventEmitter<void>();

  private debounceTimer: any;

  readonly hasValue = computed(() => {
    return !!(this._value() && this._value().trim().length > 0);
  });

  readonly inputClasses = computed(() => {
    const classes = ['search-input', `search-input-${this.size}`];

    if (this.disabled) classes.push('search-input-disabled');
    if (this.hasValue()) classes.push('search-input-has-value');

    return classes.join(' ');
  });

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const newValue = target.value;
    this._value.set(newValue);

    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.searchChange.emit(newValue);
    }, this.debounceTime);
  }

  onClear(): void {
    this._value.set('');
    this.searchChange.emit('');
    this.clear.emit();
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      clearTimeout(this.debounceTimer);
      this.searchChange.emit(this._value());
    }
  }
}
