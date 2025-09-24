import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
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

  @Input() placeholder = 'Seleccionar fecha';
  @Input() label = '';
  @Input() required = false;
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() min: string | null = null;
  @Input() max: string | null = null;
  @Input() icon: any = null;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() errorMessage = '';
  @Input() helpText = '';
  @Input() format: 'date' | 'datetime-local' = 'date';
  @Input() showIcon = true;

  @Output() valueChange = new EventEmitter<string>();
  @Output() focus = new EventEmitter<FocusEvent>();
  @Output() blur = new EventEmitter<FocusEvent>();

  value = '';
  isFocused = false;

  private onChange = (value: string) => {};
  private onTouched = () => {};

  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.onChange(this.value);
    this.valueChange.emit(this.value);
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

  get hasError(): boolean {
    return !!this.errorMessage;
  }

  get inputClasses(): string {
    const classes = ['date-field', `date-${this.size}`];

    if (this.hasError) classes.push('date-error');
    if (this.disabled) classes.push('date-disabled');
    if (this.isFocused) classes.push('date-focused');
    if (this.showIcon) classes.push('date-with-icon');

    return classes.join(' ');
  }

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
