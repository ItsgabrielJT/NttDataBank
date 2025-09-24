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
  private _value = signal('');
  private _isFocused = signal(false);
  private _disabled = signal(false);
  private _errorMessage = signal('');

  @Input() placeholder = '';
  @Input() label = '';
  @Input() required = false;
  @Input() set disabled(value: boolean) {
    this._disabled.set(value);
  }
  get disabled(): boolean {
    return this._disabled();
  }
  @Input() readonly = false;
  @Input() maxlength: number | null = null;
  @Input() minlength: number | null = null;
  @Input() rows = 3;
  @Input() cols: number | null = null;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() set errorMessage(value: string) {
    this._errorMessage.set(value);
  }
  get errorMessage(): string {
    return this._errorMessage();
  }
  @Input() helpText = '';
  @Input() resize: 'none' | 'both' | 'horizontal' | 'vertical' = 'vertical';

  @Output() valueChange = new EventEmitter<string>();
  @Output() focus = new EventEmitter<FocusEvent>();
  @Output() blur = new EventEmitter<FocusEvent>();

  get value(): string {
    return this._value();
  }

  get isFocused(): boolean {
    return this._isFocused();
  }

  readonly hasError = computed(() => !!this._errorMessage());

  readonly textareaClasses = computed(() => {
    const classes = ['textarea-field', `textarea-${this.size}`];

    if (this.hasError()) classes.push('textarea-error');
    if (this.disabled) classes.push('textarea-disabled');
    if (this._isFocused()) classes.push('textarea-focused');

    return classes.join(' ');
  });

  readonly textareaStyles = computed(() => {
    return {
      resize: this.resize,
    };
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
    const target = event.target as HTMLTextAreaElement;
    const newValue = target.value;
    this._value.set(newValue);
    this.onChange(newValue);
    this.valueChange.emit(newValue);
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
}
