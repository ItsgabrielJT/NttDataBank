import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TextareaComponent } from './textarea.component';

describe('TextareaComponent', () => {
  let component: TextareaComponent;
  let fixture: ComponentFixture<TextareaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextareaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TextareaComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.placeholder).toBe('');
    expect(component.label).toBe('');
    expect(component.required).toBe(false);
    expect(component.disabled).toBe(false);
    expect(component.readonly).toBe(false);
    expect(component.maxlength).toBe(null);
    expect(component.minlength).toBe(null);
    expect(component.rows).toBe(3);
    expect(component.cols).toBe(null);
    expect(component.size).toBe('md');
    expect(component.errorMessage).toBe('');
    expect(component.helpText).toBe('');
    expect(component.resize).toBe('vertical');
    expect(component.value).toBe('');
    expect(component.isFocused).toBe(false);
  });

  describe('hasError computed', () => {
    it('should return false when no error message', () => {
      expect(component.hasError()).toBe(false);
    });

    it('should return true when error message exists', () => {
      component['_errorMessage'].set('Error message');
      expect(component.hasError()).toBe(true);
    });
  });

  describe('textareaClasses computed', () => {
    it('should return basic classes', () => {
      const classes = component.textareaClasses();
      expect(classes).toContain('textarea-field');
      expect(classes).toContain('textarea-md');
    });

    it('should include error class when has error', () => {
      component['_errorMessage'].set('Error');
      const classes = component.textareaClasses();
      expect(classes).toContain('textarea-error');
    });

    it('should include disabled class when disabled', () => {
      component.disabled = true;
      const classes = component.textareaClasses();
      expect(classes).toContain('textarea-disabled');
    });

    it('should include focused class when focused', () => {
      component['_isFocused'].set(true);
      const classes = component.textareaClasses();
      expect(classes).toContain('textarea-focused');
    });

    it('should not include error class when no error', () => {
      const classes = component.textareaClasses();
      expect(classes).not.toContain('textarea-error');
    });

    it('should not include disabled class when not disabled', () => {
      const classes = component.textareaClasses();
      expect(classes).not.toContain('textarea-disabled');
    });

    it('should not include focused class when not focused', () => {
      const classes = component.textareaClasses();
      expect(classes).not.toContain('textarea-focused');
    });
  });

  describe('textareaStyles computed', () => {
    it('should return resize style', () => {
      const styles = component.textareaStyles();
      expect(styles.resize).toBe('vertical');
    });

    it('should return custom resize style', () => {
      component.resize = 'both';
      const styles = component.textareaStyles();
      expect(styles.resize).toBe('both');
    });
  });

  describe('ControlValueAccessor implementation', () => {
    it('should write value', () => {
      component.writeValue('test value');
      expect(component.value).toBe('test value');
    });

    it('should write empty string for null value', () => {
      component.writeValue(null as any);
      expect(component.value).toBe('');
    });

    it('should write empty string for undefined value', () => {
      component.writeValue(undefined as any);
      expect(component.value).toBe('');
    });

    it('should register onChange callback', () => {
      const callback = jest.fn();
      component.registerOnChange(callback);
      expect(component['onChange']).toBe(callback);
    });

    it('should register onTouched callback', () => {
      const callback = jest.fn();
      component.registerOnTouched(callback);
      expect(component['onTouched']).toBe(callback);
    });

    it('should set disabled state', () => {
      component.setDisabledState(true);
      expect(component.disabled).toBe(true);
    });
  });

  describe('onInput method', () => {
    it('should update value and emit events', () => {
      jest.spyOn(component.valueChange, 'emit');
      jest.spyOn(component, 'onChange');
      const mockEvent = {
        target: { value: 'new value' },
      } as any;

      component.onInput(mockEvent);

      expect(component.value).toBe('new value');
      expect(component.onChange).toHaveBeenCalledWith('new value');
      expect(component.valueChange.emit).toHaveBeenCalledWith('new value');
    });
  });

  describe('onFocus method', () => {
    it('should set focused state and emit focus event', () => {
      jest.spyOn(component.focus, 'emit');
      const mockEvent = new FocusEvent('focus');

      component.onFocus(mockEvent);

      expect(component.isFocused).toBe(true);
      expect(component.focus.emit).toHaveBeenCalledWith(mockEvent);
    });
  });

  describe('onBlur method', () => {
    it('should set focused state to false, call onTouched and emit blur event', () => {
      jest.spyOn(component.blur, 'emit');
      jest.spyOn(component, 'onTouched');
      const mockEvent = new FocusEvent('blur');

      component.onBlur(mockEvent);

      expect(component.isFocused).toBe(false);
      expect(component.onTouched).toHaveBeenCalled();
      expect(component.blur.emit).toHaveBeenCalledWith(mockEvent);
    });
  });

  describe('Input properties', () => {
    it('should accept all input properties', () => {
      component.placeholder = 'Custom placeholder';
      component.label = 'Custom label';
      component.required = true;
      component.disabled = true;
      component.readonly = true;
      component.maxlength = 100;
      component.minlength = 5;
      component.rows = 5;
      component.cols = 50;
      component.size = 'lg';
      component.errorMessage = 'Custom error';
      component.helpText = 'Custom help';
      component.resize = 'both';

      expect(component.placeholder).toBe('Custom placeholder');
      expect(component.label).toBe('Custom label');
      expect(component.required).toBe(true);
      expect(component.disabled).toBe(true);
      expect(component.readonly).toBe(true);
      expect(component.maxlength).toBe(100);
      expect(component.minlength).toBe(5);
      expect(component.rows).toBe(5);
      expect(component.cols).toBe(50);
      expect(component.size).toBe('lg');
      expect(component.errorMessage).toBe('Custom error');
      expect(component.helpText).toBe('Custom help');
      expect(component.resize).toBe('both');
    });
  });
});
