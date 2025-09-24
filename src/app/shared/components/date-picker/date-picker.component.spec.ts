import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DatePickerComponent } from './date-picker.component';
import { LucideAngularModule, Calendar } from 'lucide-angular';

/**
 * Pruebas unitarias para DatePickerComponent
 *
 * Este archivo contiene las pruebas para el componente de selección de fechas
 * refactorizado con las nuevas directivas de control de flujo @if y @defer,
 * y optimizado con signals para mejor rendimiento.
 *
 * Principios aplicados:
 * - Single Responsibility: Cada prueba se enfoca en una funcionalidad específica
 * - Clean Code: Nombres descriptivos y estructura AAA
 * - Performance: Pruebas de signals y computed values
 */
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
      // Assert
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
      // Act
      component.writeValue('2024-01-15');

      // Assert
      expect(component.value).toBe('2024-01-15');
    });

    it('debería actualizar el signal de foco correctamente', () => {
      // Act
      component.onFocus(new FocusEvent('focus'));

      // Assert
      expect(component.isFocused).toBe(true);
    });

    it('debería calcular hasError correctamente', () => {
      // Arrange
      component.errorMessage = 'Error de validación';

      // Act
      const hasError = component.hasError();

      // Assert
      expect(hasError).toBe(true);
    });

    it('debería calcular inputClasses correctamente', () => {
      // Arrange
      component.size = 'lg';
      component.errorMessage = 'Error';
      component.disabled = true;

      // Act
      const classes = component.inputClasses();

      // Assert
      expect(classes).toContain('date-field');
      expect(classes).toContain('date-lg');
      expect(classes).toContain('date-error');
      expect(classes).toContain('date-disabled');
    });

    it('debería incluir clase de foco cuando está enfocado', () => {
      // Arrange
      component.onFocus(new FocusEvent('focus'));

      // Act
      const classes = component.inputClasses();

      // Assert
      expect(classes).toContain('date-focused');
    });

    it('debería incluir clase de icono cuando showIcon es true', () => {
      // Arrange
      component.showIcon = true;

      // Act
      const classes = component.inputClasses();

      // Assert
      expect(classes).toContain('date-with-icon');
    });
  });

  describe('ControlValueAccessor', () => {
    it('debería escribir valor correctamente', () => {
      // Arrange
      const testValue = '2024-12-25';

      // Act
      component.writeValue(testValue);

      // Assert
      expect(component.value).toBe(testValue);
    });

    it('debería manejar valor nulo o undefined', () => {
      // Act
      component.writeValue(null as any);
      component.writeValue(undefined as any);

      // Assert
      expect(component.value).toBe('');
    });

    it('debería registrar onChange callback', () => {
      // Arrange
      const mockCallback = jest.fn();

      // Act
      component.registerOnChange(mockCallback);
      component.onInput({ target: { value: '2024-01-01' } } as any);

      // Assert
      expect(mockCallback).toHaveBeenCalledWith('2024-01-01');
    });

    it('debería registrar onTouched callback', () => {
      // Arrange
      const mockCallback = jest.fn();

      // Act
      component.registerOnTouched(mockCallback);
      component.onBlur(new FocusEvent('blur'));

      // Assert
      expect(mockCallback).toHaveBeenCalled();
    });

    it('debería establecer estado deshabilitado', () => {
      // Act
      component.setDisabledState(true);

      // Assert
      expect(component.disabled).toBe(true);
    });
  });

  describe('Eventos de Input', () => {
    it('debería emitir valueChange al cambiar el valor', () => {
      // Arrange
      const emitSpy = jest.spyOn(component.valueChange, 'emit');

      // Act
      component.onInput({ target: { value: '2024-06-15' } } as any);

      // Assert
      expect(emitSpy).toHaveBeenCalledWith('2024-06-15');
      expect(component.value).toBe('2024-06-15');
    });

    it('debería emitir evento focus', () => {
      // Arrange
      const emitSpy = jest.spyOn(component.focus, 'emit');
      const focusEvent = new FocusEvent('focus');

      // Act
      component.onFocus(focusEvent);

      // Assert
      expect(emitSpy).toHaveBeenCalledWith(focusEvent);
      expect(component.isFocused).toBe(true);
    });

    it('debería emitir evento blur', () => {
      // Arrange
      const emitSpy = jest.spyOn(component.blur, 'emit');
      const blurEvent = new FocusEvent('blur');

      // Act
      component.onBlur(blurEvent);

      // Assert
      expect(emitSpy).toHaveBeenCalledWith(blurEvent);
      expect(component.isFocused).toBe(false);
    });
  });

  describe('Getters Computados', () => {
    it('debería retornar tipo de input correcto', () => {
      // Arrange
      component.format = 'datetime-local';

      // Act
      const inputType = component.inputType;

      // Assert
      expect(inputType).toBe('datetime-local');
    });

    it('debería retornar fecha actual en formato correcto', () => {
      // Act
      const todayDate = component.todayDate;

      // Assert
      expect(todayDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(todayDate)).toBeInstanceOf(Date);
    });

    it('debería retornar fecha mínima correctamente', () => {
      // Arrange
      component.min = '2024-01-01';

      // Act
      const minDate = component.minDate;

      // Assert
      expect(minDate).toBe('2024-01-01');
    });

    it('debería retornar string vacío cuando min es null', () => {
      // Arrange
      component.min = null;

      // Act
      const minDate = component.minDate;

      // Assert
      expect(minDate).toBe('');
    });

    it('debería retornar fecha máxima correctamente', () => {
      // Arrange
      component.max = '2024-12-31';

      // Act
      const maxDate = component.maxDate;

      // Assert
      expect(maxDate).toBe('2024-12-31');
    });
  });

  describe('Integración con FormControl', () => {
    it('debería funcionar correctamente con FormControl', () => {
      // Arrange
      const formControl = new FormControl('2024-03-15');

      // Act
      component.writeValue(formControl.value || '');
      fixture.detectChanges();

      // Assert
      expect(component.value).toBe('2024-03-15');
    });

    it('debería actualizar FormControl cuando cambia el valor', () => {
      // Arrange
      const formControl = new FormControl('');
      let changedValue = '';
      formControl.valueChanges.subscribe(value => {
        changedValue = value || '';
      });

      // Act
      component.registerOnChange(value => formControl.setValue(value));
      component.onInput({ target: { value: '2024-07-20' } } as any);

      // Assert
      expect(changedValue).toBe('2024-07-20');
    });
  });

  describe('Renderizado con @if', () => {
    it('debería mostrar label cuando se proporciona', () => {
      // Arrange
      component.label = 'Fecha de nacimiento';
      fixture.detectChanges();

      // Act
      const labelElement = fixture.nativeElement.querySelector('.date-label');

      // Assert
      expect(labelElement).toBeTruthy();
      expect(labelElement.textContent).toContain('Fecha de nacimiento');
    });

    it('debería ocultar label cuando no se proporciona', () => {
      // Arrange
      component.label = '';
      fixture.detectChanges();

      // Act
      const labelElement = fixture.nativeElement.querySelector('.date-label');

      // Assert
      expect(labelElement).toBeFalsy();
    });

    it('debería mostrar asterisco cuando es requerido', () => {
      // Arrange
      component.label = 'Fecha';
      component.required = true;
      fixture.detectChanges();

      // Act
      const asteriskElement = fixture.nativeElement.querySelector('.required-asterisk');

      // Assert
      expect(asteriskElement).toBeTruthy();
      expect(asteriskElement.textContent).toBe('*');
    });

    it('debería mostrar mensaje de error cuando hay error', () => {
      // Arrange
      component.errorMessage = 'Fecha inválida';
      fixture.detectChanges();

      // Act
      const errorElement = fixture.nativeElement.querySelector('.date-error-message');

      // Assert
      expect(errorElement).toBeTruthy();
      expect(errorElement.textContent).toContain('Fecha inválida');
    });

    it('debería mostrar mensaje de ayuda cuando no hay error', () => {
      // Arrange
      component.helpText = 'Selecciona una fecha válida';
      component.errorMessage = '';
      fixture.detectChanges();

      // Act
      const helpElement = fixture.nativeElement.querySelector('.date-help');

      // Assert
      expect(helpElement).toBeTruthy();
      expect(helpElement.textContent).toContain('Selecciona una fecha válida');
    });
  });

  describe('Renderizado con @defer', () => {
    it('debería mostrar icono cuando showIcon es true', () => {
      // Arrange
      component.showIcon = true;
      component.icon = Calendar;
      fixture.detectChanges();

      // Act
      const iconElement = fixture.nativeElement.querySelector('.date-icon');

      // Assert
      expect(iconElement).toBeTruthy();
    });

    it('debería ocultar icono cuando showIcon es false', () => {
      // Arrange
      component.showIcon = false;
      fixture.detectChanges();

      // Act
      const iconElement = fixture.nativeElement.querySelector('.date-icon');

      // Assert
      expect(iconElement).toBeFalsy();
    });
  });

  describe('Performance y Optimización', () => {
    it('debería actualizar computed values eficientemente', () => {
      // Arrange
      component.errorMessage = 'Error';
      component.disabled = true;
      component.size = 'lg';

      // Act
      const classes = component.inputClasses();

      // Assert
      expect(classes).toContain('date-field');
      expect(classes).toContain('date-error');
      expect(classes).toContain('date-disabled');
    });

    it('debería manejar múltiples cambios de estado sin problemas', () => {
      // Act & Assert - No debería lanzar errores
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
      // Act
      component.onInput({ target: { value: null } } as any);
      component.onInput({ target: { value: undefined } } as any);

      // Assert
      expect(component.value).toBe('');
    });

    it('debería manejar eventos nulos', () => {
      // Act & Assert - No debería lanzar errores
      expect(() => {
        component.onFocus(null as any);
        component.onBlur(null as any);
        component.onInput(null as any);
      }).not.toThrow();
    });

    it('debería manejar cambios rápidos de estado', () => {
      // Act & Assert - No debería lanzar errores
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
