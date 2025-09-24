import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';

@Component({
  selector: 'app-textarea',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './textarea.component.html',
  styleUrls: ['./textarea.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextareaComponent),
      multi: true,
    },
  ],
})
export class TextareaComponent implements ControlValueAccessor {
  @Input() placeholder = '';
  @Input() label = '';
  @Input() required = false;
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() maxlength: number | null = null;
  @Input() minlength: number | null = null;
  @Input() rows = 3;
  @Input() cols: number | null = null;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() errorMessage = '';
  @Input() helpText = '';
  @Input() resize: 'none' | 'both' | 'horizontal' | 'vertical' = 'vertical';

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
    const target = event.target as HTMLTextAreaElement;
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

  get textareaClasses(): string {
    const classes = ['textarea-field', `textarea-${this.size}`];

    if (this.hasError) classes.push('textarea-error');
    if (this.disabled) classes.push('textarea-disabled');
    if (this.isFocused) classes.push('textarea-focused');

    return classes.join(' ');
  }

  get textareaStyles(): { [key: string]: string } {
    return {
      resize: this.resize,
    };
  }
}
