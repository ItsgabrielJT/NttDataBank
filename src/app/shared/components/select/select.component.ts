import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
  computed,
  signal,
} from '@angular/core';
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

  private _value = signal<any>(null);
  private _isOpen = signal(false);
  private _isFocused = signal(false);
  private _searchTerm = signal('');
  private _disabled = signal(false);
  private _errorMessage = signal('');

  @Input() options: SelectOption[] = [];
  @Input() placeholder = 'Seleccionar...';
  @Input() label = '';
  @Input() required = false;
  @Input() set disabled(value: boolean) {
    this._disabled.set(value);
  }
  get disabled(): boolean {
    return this._disabled();
  }
  @Input() multiple = false;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() set errorMessage(value: string) {
    this._errorMessage.set(value);
  }
  get errorMessage(): string {
    return this._errorMessage();
  }
  @Input() helpText = '';
  @Input() searchable = false;
  @Input() clearable = false;

  @Output() valueChange = new EventEmitter<any>();
  @Output() focus = new EventEmitter<FocusEvent>();
  @Output() blur = new EventEmitter<FocusEvent>();

  get value(): any {
    return this._value();
  }

  get isOpen(): boolean {
    return this._isOpen();
  }

  get isFocused(): boolean {
    return this._isFocused();
  }

  get searchTerm(): string {
    return this._searchTerm();
  }

  private onChange = (value: any) => {};
  private onTouched = () => {};

  readonly selectedOptions = computed(() => {
    if (this.multiple && Array.isArray(this._value())) {
      return this.options.filter(option => this._value().includes(option.value));
    } else {
      return this.options.filter(option => option.value === this._value());
    }
  });

  readonly displayText = computed(() => {
    const selected = this.selectedOptions();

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
  });

  readonly filteredOptions = computed(() => {
    if (!this.searchable || !this._searchTerm()) {
      return this.options;
    }

    return this.options.filter(option =>
      option.label.toLowerCase().includes(this._searchTerm().toLowerCase())
    );
  });

  readonly hasError = computed(() => !!this._errorMessage());

  readonly selectClasses = computed(() => {
    const classes = ['select-field', `select-${this.size}`];

    if (this.hasError()) classes.push('select-error');
    if (this.disabled) classes.push('select-disabled');
    if (this._isFocused()) classes.push('select-focused');
    if (this._isOpen()) classes.push('select-open');

    return classes.join(' ');
  });

  writeValue(value: any): void {
    this._value.set(value);
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._disabled.set(isDisabled);
  }

  onFocus(event: FocusEvent): void {
    this._isFocused.set(true);
    this.focus.emit(event);
  }

  onBlur(event: FocusEvent): void {
    this._isFocused.set(false);
    this.onTouched();
    this.blur.emit(event);
  }

  onSelectionChange(option: SelectOption): void {
    if (option.disabled) return;

    if (this.multiple) {
      const currentValues = Array.isArray(this._value()) ? this._value() : [];
      const index = currentValues.indexOf(option.value);

      if (index > -1) {
        currentValues.splice(index, 1);
      } else {
        currentValues.push(option.value);
      }

      this._value.set(currentValues);
    } else {
      this._value.set(option.value);
      this._isOpen.set(false);
    }

    this.onChange(this._value());
    this.valueChange.emit(this._value());
  }

  toggleDropdown(): void {
    if (!this.disabled) {
      this._isOpen.set(!this._isOpen());
    }
  }

  clearSelection(): void {
    const newValue = this.multiple ? [] : null;
    this._value.set(newValue);
    this.onChange(newValue);
    this.valueChange.emit(newValue);
  }

  isSelected(option: SelectOption): boolean {
    if (this.multiple && Array.isArray(this._value())) {
      return this._value().includes(option.value);
    }
    return this._value() === option.value;
  }

  trackByValue(index: number, option: SelectOption): any {
    return option.value;
  }
}
