import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { LucideAngularModule, ChevronDown, X } from 'lucide-angular';

export interface SelectOption {
  value: any;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, LucideAngularModule],
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
})
export class SelectComponent implements ControlValueAccessor {
  readonly ChevronDown = ChevronDown;
  readonly X = X;

  @Input() options: SelectOption[] = [];
  @Input() placeholder = 'Seleccionar...';
  @Input() label = '';
  @Input() required = false;
  @Input() disabled = false;
  @Input() multiple = false;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() errorMessage = '';
  @Input() helpText = '';
  @Input() searchable = false;
  @Input() clearable = false;

  @Output() valueChange = new EventEmitter<any>();
  @Output() focus = new EventEmitter<FocusEvent>();
  @Output() blur = new EventEmitter<FocusEvent>();

  value: any = null;
  isOpen = false;
  isFocused = false;
  searchTerm = '';

  private onChange = (value: any) => {};
  private onTouched = () => {};

  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onFocus(event: FocusEvent): void {
    this.isFocused = true;
    this.focus.emit(event);
  }

  onBlur(event: FocusEvent): void {
    this.isFocused = false;
    this.onTouched();
    this.blur.emit(event);
  }

  onSelectionChange(option: SelectOption): void {
    if (option.disabled) return;

    if (this.multiple) {
      const currentValues = Array.isArray(this.value) ? this.value : [];
      const index = currentValues.indexOf(option.value);

      if (index > -1) {
        currentValues.splice(index, 1);
      } else {
        currentValues.push(option.value);
      }

      this.value = currentValues;
    } else {
      this.value = option.value;
      this.isOpen = false;
    }

    this.onChange(this.value);
    this.valueChange.emit(this.value);
  }

  toggleDropdown(): void {
    if (!this.disabled) {
      this.isOpen = !this.isOpen;
    }
  }

  clearSelection(): void {
    this.value = this.multiple ? [] : null;
    this.onChange(this.value);
    this.valueChange.emit(this.value);
  }

  get selectedOptions(): SelectOption[] {
    if (this.multiple && Array.isArray(this.value)) {
      return this.options.filter(option => this.value.includes(option.value));
    } else {
      return this.options.filter(option => option.value === this.value);
    }
  }

  get displayText(): string {
    const selected = this.selectedOptions;

    if (selected.length === 0) {
      return this.placeholder;
    }

    if (this.multiple) {
      if (selected.length === 1) {
        return selected[0].label;
      }
      return `${selected.length} elementos seleccionados`;
    }

    return selected[0]?.label || this.placeholder;
  }

  get filteredOptions(): SelectOption[] {
    if (!this.searchable || !this.searchTerm) {
      return this.options;
    }

    return this.options.filter(option =>
      option.label.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  get hasError(): boolean {
    return !!this.errorMessage;
  }

  get selectClasses(): string {
    const classes = ['select-field', `select-${this.size}`];

    if (this.hasError) classes.push('select-error');
    if (this.disabled) classes.push('select-disabled');
    if (this.isFocused) classes.push('select-focused');
    if (this.isOpen) classes.push('select-open');

    return classes.join(' ');
  }

  isSelected(option: SelectOption): boolean {
    if (this.multiple && Array.isArray(this.value)) {
      return this.value.includes(option.value);
    }
    return this.value === option.value;
  }

  trackByValue(index: number, option: SelectOption): any {
    return option.value;
  }
}
