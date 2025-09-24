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
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { LucideAngularModule, Calendar } from 'lucide-angular';

@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  templateUrl: './date-picker.component.html',
  styleUrls: ['./date-picker.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatePickerComponent),
      multi: true,
    },
  ],
})
export class DatePickerComponent implements ControlValueAccessor {
  readonly Calendar = Calendar;

  // Signals para mejor rendimiento
  private _value = signal('');
  private _isFocused = signal(false);
  private _errorMessage = signal('');
  private _disabled = signal(false);

  @Input() placeholder = 'Seleccionar fecha';
  @Input() label = '';
  @Input() required = false;
  @Input() set disabled(value: boolean) {
    this._disabled.set(value);
  }
  get disabled(): boolean {
    return this._disabled();
  }
  @Input() readonly = false;
  @Input() min: string | null = null;
  @Input() max: string | null = null;
  @Input() icon: any = Calendar;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() set errorMessage(value: string) {
    this._errorMessage.set(value);
  }
  get errorMessage(): string {
    return this._errorMessage();
  }
  @Input() helpText = '';
  @Input() format: 'date' | 'datetime-local' = 'date';
  @Input() showIcon = true;

  @Output() valueChange = new EventEmitter<string>();
  @Output() focus = new EventEmitter<FocusEvent>();
  @Output() blur = new EventEmitter<FocusEvent>();

  // Getters computados para mejor rendimiento
  get value(): string {
    return this._value();
  }

  get isFocused(): boolean {
    return this._isFocused();
  }

  // Computed signals para optimización
  readonly hasError = computed(() => !!this._errorMessage());
  readonly inputClasses = computed(() => {
    const classes = ['date-field', `date-${this.size}`];

    if (this.hasError()) classes.push('date-error');
    if (this.disabled) classes.push('date-disabled');
    if (this._isFocused()) classes.push('date-focused');
    if (this.showIcon) classes.push('date-with-icon');

    return classes.join(' ');
  });

  private onChange = (value: string) => {};
  private onTouched = () => {};

  writeValue(value: string): void {
    this._value.set(value || '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._disabled.set(isDisabled);
  }

  onInput(event: Event): void {
    if (!event || !event.target) {
      return;
    }
    const target = event.target as HTMLInputElement;
    const newValue = target.value || '';
    this._value.set(newValue);
    this.onChange(newValue);
    this.valueChange.emit(newValue);
  }

  onFocus(event: FocusEvent): void {
    this._isFocused.set(true);
    if (event) {
      this.focus.emit(event);
    }
  }

  onBlur(event: FocusEvent): void {
    this._isFocused.set(false);
    this.onTouched();
    if (event) {
      this.blur.emit(event);
    }
  }

  // Getters optimizados
  get inputType(): string {
    return this.format;
  }

  get todayDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  get minDate(): string {
    return this.min || '';
  }

  get maxDate(): string {
    return this.max || '';
  }
}
