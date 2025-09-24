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
import { LucideAngularModule, Eye, EyeOff } from 'lucide-angular';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, LucideAngularModule],
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent implements ControlValueAccessor {
  readonly Eye = Eye;
  readonly EyeOff = EyeOff;

  // Signals para mejor rendimiento
  private _value = signal('');
  private _showPassword = signal(false);
  private _isFocused = signal(false);
  private _disabled = signal(false);
  private _errorMessage = signal('');
  private _type = signal<'text' | 'email' | 'password' | 'number' | 'tel' | 'url'>('text');

  @Input() set type(value: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url') {
    this._type.set(value);
  }
  get type() {
    return this._type();
  }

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
  @Input() min: number | null = null;
  @Input() max: number | null = null;
  @Input() step: number | null = null;
  @Input() pattern: string | null = null;
  @Input() autocomplete: string | null = null;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() icon: any = null;
  @Input() iconPosition: 'left' | 'right' = 'left';
  @Input() set errorMessage(value: string) {
    this._errorMessage.set(value);
  }
  get errorMessage(): string {
    return this._errorMessage();
  }
  @Input() helpText = '';
  @Input() showPasswordToggle = false;

  @Output() valueChange = new EventEmitter<string>();
  @Output() focus = new EventEmitter<FocusEvent>();
  @Output() blur = new EventEmitter<FocusEvent>();

  // Getters computados para mejor rendimiento
  get value(): string {
    return this._value();
  }

  get showPassword(): boolean {
    return this._showPassword();
  }

  get isFocused(): boolean {
    return this._isFocused();
  }

  // Computed signals para optimización
  readonly hasError = computed(() => !!this._errorMessage());
  readonly inputClasses = computed(() => {
    const classes = ['input-field', `input-${this.size}`];

    if (this.hasError()) classes.push('input-error');
    if (this.disabled) classes.push('input-disabled');
    if (this._isFocused()) classes.push('input-focused');
    if (this.icon && this.iconPosition === 'left') classes.push('input-with-left-icon');
    if (this.icon && this.iconPosition === 'right') classes.push('input-with-right-icon');
    if (this.showPasswordToggle && this.type === 'password') {
      classes.push('input-with-password-toggle');
    }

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
    const target = event.target as HTMLInputElement;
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

  togglePasswordVisibility(): void {
    this._showPassword.set(!this._showPassword());
  }

  // Getters optimizados
  get inputType(): string {
    if (this.type === 'password' && this._showPassword()) {
      return 'text';
    }
    return this.type;
  }
}
