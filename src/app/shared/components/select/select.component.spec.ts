import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectComponent, SelectOption } from './select.component';

describe('SelectComponent', () => {
  let component: SelectComponent;
  let fixture: ComponentFixture<SelectComponent>;

  const mockOptions: SelectOption[] = [
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' },
    { value: '3', label: 'Option 3', disabled: true },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectComponent);
    component = fixture.componentInstance;
    component.options = mockOptions;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.options).toEqual(mockOptions);
    expect(component.placeholder).toBe('Seleccionar...');
    expect(component.label).toBe('');
    expect(component.required).toBe(false);
    expect(component.disabled).toBe(false);
    expect(component.multiple).toBe(false);
    expect(component.size).toBe('md');
    expect(component.errorMessage).toBe('');
    expect(component.helpText).toBe('');
    expect(component.searchable).toBe(false);
    expect(component.clearable).toBe(false);
    expect(component.value).toBe(null);
    expect(component.isOpen).toBe(false);
    expect(component.isFocused).toBe(false);
    expect(component.searchTerm).toBe('');
  });

  describe('selectedOptions computed', () => {
    it('should return empty array when no value is selected', () => {
      expect(component.selectedOptions()).toEqual([]);
    });

    it('should return selected option for single selection', () => {
      component['_value'].set('1');
      expect(component.selectedOptions()).toEqual([mockOptions[0]]);
    });

    it('should return selected options for multiple selection', () => {
      component.multiple = true;
      component['_value'].set(['1', '2']);
      expect(component.selectedOptions()).toEqual([mockOptions[0], mockOptions[1]]);
    });
  });

  describe('displayText computed', () => {
    it('should return placeholder when no value is selected', () => {
      expect(component.displayText()).toBe('Seleccionar...');
    });

    it('should return option label for single selection', () => {
      component['_value'].set('1');
      expect(component.displayText()).toBe('Option 1');
    });

    it('should return count for multiple selection with multiple items', () => {
      component.multiple = true;
      component['_value'].set(['1', '2']);
      expect(component.displayText()).toBe('2 elementos seleccionados');
    });

    it('should return single label for multiple selection with one item', () => {
      component.multiple = true;
      component['_value'].set(['1']);
      expect(component.displayText()).toBe('Option 1');
    });
  });

  describe('filteredOptions computed', () => {
    it('should return all options when not searchable', () => {
      expect(component.filteredOptions()).toEqual(mockOptions);
    });

    it('should return all options when searchable but no search term', () => {
      component.searchable = true;
      expect(component.filteredOptions()).toEqual(mockOptions);
    });

    it('should filter options based on search term', () => {
      component.searchable = true;
      component['_searchTerm'].set('1');
      expect(component.filteredOptions()).toEqual([mockOptions[0]]);
    });

    it('should be case insensitive', () => {
      component.searchable = true;
      component['_searchTerm'].set('OPTION');
      expect(component.filteredOptions()).toEqual(mockOptions);
    });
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

  describe('selectClasses computed', () => {
    it('should return basic classes', () => {
      const classes = component.selectClasses();
      expect(classes).toContain('select-field');
      expect(classes).toContain('select-md');
    });

    it('should include error class when has error', () => {
      component['_errorMessage'].set('Error');
      const classes = component.selectClasses();
      expect(classes).toContain('select-error');
    });

    it('should include disabled class when disabled', () => {
      component.disabled = true;
      const classes = component.selectClasses();
      expect(classes).toContain('select-disabled');
    });

    it('should include focused class when focused', () => {
      component['_isFocused'].set(true);
      const classes = component.selectClasses();
      expect(classes).toContain('select-focused');
    });

    it('should include open class when open', () => {
      component['_isOpen'].set(true);
      const classes = component.selectClasses();
      expect(classes).toContain('select-open');
    });
  });

  describe('ControlValueAccessor implementation', () => {
    it('should write value', () => {
      component.writeValue('test');
      expect(component.value).toBe('test');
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

  describe('onSelectionChange method', () => {
    it('should not change selection for disabled option', () => {
      jest.spyOn(component.valueChange, 'emit');
      component.onSelectionChange(mockOptions[2]); // disabled option

      expect(component.valueChange.emit).not.toHaveBeenCalled();
    });

    it('should set value for single selection', () => {
      jest.spyOn(component.valueChange, 'emit');
      jest.spyOn(component, 'onChange');

      component.onSelectionChange(mockOptions[0]);

      expect(component.value).toBe('1');
      expect(component.isOpen).toBe(false);
      expect(component.onChange).toHaveBeenCalledWith('1');
      expect(component.valueChange.emit).toHaveBeenCalledWith('1');
    });

    it('should toggle value for multiple selection', () => {
      component.multiple = true;
      jest.spyOn(component.valueChange, 'emit');
      jest.spyOn(component, 'onChange');

      // First selection
      component.onSelectionChange(mockOptions[0]);
      expect(component.value).toEqual(['1']);

      // Second selection
      component.onSelectionChange(mockOptions[1]);
      expect(component.value).toEqual(['1', '2']);

      // Deselection
      component.onSelectionChange(mockOptions[0]);
      expect(component.value).toEqual(['2']);
    });
  });

  describe('toggleDropdown method', () => {
    it('should toggle dropdown when not disabled', () => {
      expect(component.isOpen).toBe(false);
      component.toggleDropdown();
      expect(component.isOpen).toBe(true);
      component.toggleDropdown();
      expect(component.isOpen).toBe(false);
    });

    it('should not toggle dropdown when disabled', () => {
      component.disabled = true;
      expect(component.isOpen).toBe(false);
      component.toggleDropdown();
      expect(component.isOpen).toBe(false);
    });
  });

  describe('clearSelection method', () => {
    it('should clear selection for single mode', () => {
      component['_value'].set('1');
      jest.spyOn(component.valueChange, 'emit');
      jest.spyOn(component, 'onChange');

      component.clearSelection();

      expect(component.value).toBe(null);
      expect(component.onChange).toHaveBeenCalledWith(null);
      expect(component.valueChange.emit).toHaveBeenCalledWith(null);
    });

    it('should clear selection for multiple mode', () => {
      component.multiple = true;
      component['_value'].set(['1', '2']);
      jest.spyOn(component.valueChange, 'emit');
      jest.spyOn(component, 'onChange');

      component.clearSelection();

      expect(component.value).toEqual([]);
      expect(component.onChange).toHaveBeenCalledWith([]);
      expect(component.valueChange.emit).toHaveBeenCalledWith([]);
    });
  });

  describe('isSelected method', () => {
    it('should return true for selected option in single mode', () => {
      component['_value'].set('1');
      expect(component.isSelected(mockOptions[0])).toBe(true);
      expect(component.isSelected(mockOptions[1])).toBe(false);
    });

    it('should return true for selected options in multiple mode', () => {
      component.multiple = true;
      component['_value'].set(['1', '2']);
      expect(component.isSelected(mockOptions[0])).toBe(true);
      expect(component.isSelected(mockOptions[1])).toBe(true);
      expect(component.isSelected(mockOptions[2])).toBe(false);
    });
  });

  describe('trackByValue method', () => {
    it('should return option value', () => {
      expect(component.trackByValue(0, mockOptions[0])).toBe('1');
      expect(component.trackByValue(1, mockOptions[1])).toBe('2');
    });
  });

  describe('Input properties', () => {
    it('should accept all input properties', () => {
      component.placeholder = 'Custom placeholder';
      component.label = 'Custom label';
      component.required = true;
      component.disabled = true;
      component.multiple = true;
      component.size = 'lg';
      component.errorMessage = 'Custom error';
      component.helpText = 'Custom help';
      component.searchable = true;
      component.clearable = true;

      expect(component.placeholder).toBe('Custom placeholder');
      expect(component.label).toBe('Custom label');
      expect(component.required).toBe(true);
      expect(component.disabled).toBe(true);
      expect(component.multiple).toBe(true);
      expect(component.size).toBe('lg');
      expect(component.errorMessage).toBe('Custom error');
      expect(component.helpText).toBe('Custom help');
      expect(component.searchable).toBe(true);
      expect(component.clearable).toBe(true);
    });
  });
});
