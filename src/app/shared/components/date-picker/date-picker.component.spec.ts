import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DatePickerComponent } from './date-picker.component';
import { LucideAngularModule, Calendar } from 'lucide-angular';


describe('DatePickerComponent', () => {
  let component: DatePickerComponent;
  let fixture: ComponentFixture<DatePickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatePickerComponent, ReactiveFormsModule, LucideAngularModule],
    }).compileComponents();

    fixture = TestBed.createComponent(DatePickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Inicialización', () => {
    it('debería crear el componente', () => {
      expect(component).toBeTruthy();
    });

    it('debería tener valores por defecto correctos', () => {
      
      expect(component.placeholder).toBe('Seleccionar fecha');
      expect(component.label).toBe('');
      expect(component.required).toBe(false);
      expect(component.disabled).toBe(false);
      expect(component.readonly).toBe(false);
      expect(component.size).toBe('md');
      expect(component.format).toBe('date');
      expect(component.showIcon).toBe(true);
      expect(component.value).toBe('');
      expect(component.isFocused).toBe(false);
    });
  });

  describe('Signals y Computed Values', () => {
    it('debería actualizar el signal de valor correctamente', () => {
      
      component.writeValue('2024-01-15');

      
      expect(component.value).toBe('2024-01-15');
    });

    it('debería actualizar el signal de foco correctamente', () => {
      
      component.onFocus(new FocusEvent('focus'));

      
      expect(component.isFocused).toBe(true);
    });

    it('debería calcular hasError correctamente', () => {
      
      component.errorMessage = 'Error de validación';

      
      const hasError = component.hasError();

      
      expect(hasError).toBe(true);
    });

    it('debería calcular inputClasses correctamente', () => {
      
      component.size = 'lg';
      component.errorMessage = 'Error';
      component.disabled = true;

      
      const classes = component.inputClasses();

      
      expect(classes).toContain('date-field');
      expect(classes).toContain('date-lg');
      expect(classes).toContain('date-error');
      expect(classes).toContain('date-disabled');
    });

    it('debería incluir clase de foco cuando está enfocado', () => {
      
      component.onFocus(new FocusEvent('focus'));

      
      const classes = component.inputClasses();

      
      expect(classes).toContain('date-focused');
    });

    it('debería incluir clase de icono cuando showIcon es true', () => {
      
      component.showIcon = true;

      
      const classes = component.inputClasses();

      
      expect(classes).toContain('date-with-icon');
    });
  });

  describe('ControlValueAccessor', () => {
    it('debería escribir valor correctamente', () => {
      
      const testValue = '2024-12-25';

      
      component.writeValue(testValue);

      
      expect(component.value).toBe(testValue);
    });

    it('debería manejar valor nulo o undefined', () => {
      
      component.writeValue(null as any);
      component.writeValue(undefined as any);

      
      expect(component.value).toBe('');
    });

    it('debería registrar onChange callback', () => {
      
      const mockCallback = jest.fn();

      
      component.registerOnChange(mockCallback);
      component.onInput({ target: { value: '2024-01-01' } } as any);

      
      expect(mockCallback).toHaveBeenCalledWith('2024-01-01');
    });

    it('debería registrar onTouched callback', () => {
      
      const mockCallback = jest.fn();

      
      component.registerOnTouched(mockCallback);
      component.onBlur(new FocusEvent('blur'));

      
      expect(mockCallback).toHaveBeenCalled();
    });

    it('debería establecer estado deshabilitado', () => {
      
      component.setDisabledState(true);

      
      expect(component.disabled).toBe(true);
    });
  });

  describe('Eventos de Input', () => {
    it('debería emitir valueChange al cambiar el valor', () => {
      
      const emitSpy = jest.spyOn(component.valueChange, 'emit');

      
      component.onInput({ target: { value: '2024-06-15' } } as any);

      
      expect(emitSpy).toHaveBeenCalledWith('2024-06-15');
      expect(component.value).toBe('2024-06-15');
    });

    it('debería emitir evento focus', () => {
      
      const emitSpy = jest.spyOn(component.focus, 'emit');
      const focusEvent = new FocusEvent('focus');

      
      component.onFocus(focusEvent);

      
      expect(emitSpy).toHaveBeenCalledWith(focusEvent);
      expect(component.isFocused).toBe(true);
    });

    it('debería emitir evento blur', () => {
      
      const emitSpy = jest.spyOn(component.blur, 'emit');
      const blurEvent = new FocusEvent('blur');

      
      component.onBlur(blurEvent);

      
      expect(emitSpy).toHaveBeenCalledWith(blurEvent);
      expect(component.isFocused).toBe(false);
    });
  });

  describe('Getters Computados', () => {
    it('debería retornar tipo de input correcto', () => {
      
      component.format = 'datetime-local';

      
      const inputType = component.inputType;

      
      expect(inputType).toBe('datetime-local');
    });

    it('debería retornar fecha actual en formato correcto', () => {
      
      const todayDate = component.todayDate;

      
      expect(todayDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(todayDate)).toBeInstanceOf(Date);
    });

    it('debería retornar fecha mínima correctamente', () => {
      
      component.min = '2024-01-01';

      
      const minDate = component.minDate;

      
      expect(minDate).toBe('2024-01-01');
    });

    it('debería retornar string vacío cuando min es null', () => {
      
      component.min = null;

      
      const minDate = component.minDate;

      
      expect(minDate).toBe('');
    });

    it('debería retornar fecha máxima correctamente', () => {
      
      component.max = '2024-12-31';

      
      const maxDate = component.maxDate;

      
      expect(maxDate).toBe('2024-12-31');
    });
  });

  describe('Integración con FormControl', () => {
    it('debería funcionar correctamente con FormControl', () => {
      
      const formControl = new FormControl('2024-03-15');

      
      component.writeValue(formControl.value || '');
      fixture.detectChanges();

      
      expect(component.value).toBe('2024-03-15');
    });

    it('debería actualizar FormControl cuando cambia el valor', () => {
      
      const formControl = new FormControl('');
      let changedValue = '';
      formControl.valueChanges.subscribe(value => {
        changedValue = value || '';
      });

      
      component.registerOnChange(value => formControl.setValue(value));
      component.onInput({ target: { value: '2024-07-20' } } as any);

      
      expect(changedValue).toBe('2024-07-20');
    });
  });

  describe('Renderizado con @if', () => {
    it('debería mostrar label cuando se proporciona', () => {
      
      component.label = 'Fecha de nacimiento';
      fixture.detectChanges();

      
      const labelElement = fixture.nativeElement.querySelector('.date-label');

      
      expect(labelElement).toBeTruthy();
      expect(labelElement.textContent).toContain('Fecha de nacimiento');
    });

    it('debería ocultar label cuando no se proporciona', () => {
      
      component.label = '';
      fixture.detectChanges();

      
      const labelElement = fixture.nativeElement.querySelector('.date-label');

      
      expect(labelElement).toBeFalsy();
    });

    it('debería mostrar asterisco cuando es requerido', () => {
      
      component.label = 'Fecha';
      component.required = true;
      fixture.detectChanges();

      
      const asteriskElement = fixture.nativeElement.querySelector('.required-asterisk');

      
      expect(asteriskElement).toBeTruthy();
      expect(asteriskElement.textContent).toBe('*');
    });

    it('debería mostrar mensaje de error cuando hay error', () => {
      
      component.errorMessage = 'Fecha inválida';
      fixture.detectChanges();

      
      const errorElement = fixture.nativeElement.querySelector('.date-error-message');

      
      expect(errorElement).toBeTruthy();
      expect(errorElement.textContent).toContain('Fecha inválida');
    });

    it('debería mostrar mensaje de ayuda cuando no hay error', () => {
      
      component.helpText = 'Selecciona una fecha válida';
      component.errorMessage = '';
      fixture.detectChanges();

      
      const helpElement = fixture.nativeElement.querySelector('.date-help');

      
      expect(helpElement).toBeTruthy();
      expect(helpElement.textContent).toContain('Selecciona una fecha válida');
    });
  });

  describe('Renderizado con @defer', () => {
    it('debería mostrar icono cuando showIcon es true', () => {
      
      component.showIcon = true;
      component.icon = Calendar;
      fixture.detectChanges();

      
      const iconElement = fixture.nativeElement.querySelector('.date-icon');

      
      expect(iconElement).toBeTruthy();
    });

    it('debería ocultar icono cuando showIcon es false', () => {
      
      component.showIcon = false;
      fixture.detectChanges();

      
      const iconElement = fixture.nativeElement.querySelector('.date-icon');

      
      expect(iconElement).toBeFalsy();
    });
  });

  describe('Performance y Optimización', () => {
    it('debería actualizar computed values eficientemente', () => {
      
      component.errorMessage = 'Error';
      component.disabled = true;
      component.size = 'lg';

      
      const classes = component.inputClasses();

      
      expect(classes).toContain('date-field');
      expect(classes).toContain('date-error');
      expect(classes).toContain('date-disabled');
    });

    it('debería manejar múltiples cambios de estado sin problemas', () => {
      expect(() => {
        component.writeValue('2024-01-01');
        component.onFocus(new FocusEvent('focus'));
        component.errorMessage = 'Error';
        component.disabled = true;
        component.onBlur(new FocusEvent('blur'));
        component.errorMessage = '';
        component.disabled = false;
      }).not.toThrow();
    });
  });

  describe('Edge Cases', () => {
    it('debería manejar valores de entrada inválidos', () => {
      
      component.onInput({ target: { value: null } } as any);
      component.onInput({ target: { value: undefined } } as any);

      
      expect(component.value).toBe('');
    });

    it('debería manejar eventos nulos', () => {
      expect(() => {
        component.onFocus(null as any);
        component.onBlur(null as any);
        component.onInput(null as any);
      }).not.toThrow();
    });

    it('debería manejar cambios rápidos de estado', () => {
      expect(() => {
        for (let i = 0; i < 100; i++) {
          component.writeValue(`2024-${String((i % 12) + 1).padStart(2, '0')}-15`);
          component.onFocus(new FocusEvent('focus'));
          component.onBlur(new FocusEvent('blur'));
        }
      }).not.toThrow();
    });
  });
});
