import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { InputComponent } from './input.component';
import { LucideAngularModule, Search, Eye, EyeOff } from 'lucide-angular';

/**
 * Pruebas unitarias para InputComponent
 *
 * Este archivo contiene las pruebas para el componente de input refactorizado
 * con las nuevas directivas de control de flujo @if y @defer, y optimizado
 * con signals para mejor rendimiento.
 *
 * Principios aplicados:
 * - Single Responsibility: Cada prueba se enfoca en una funcionalidad específica
 * - Clean Code: Nombres descriptivos y estructura AAA
 * - Performance: Pruebas de signals y computed values
 */
describe('InputComponent', () => {
  let component: InputComponent;
  let fixture: ComponentFixture<InputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputComponent, ReactiveFormsModule, FormsModule, LucideAngularModule],
    }).compileComponents();

    fixture = TestBed.createComponent(InputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Inicialización', () => {
    it('debería crear el componente', () => {
      expect(component).toBeTruthy();
    });

    it('debería tener valores por defecto correctos', () => {
      // Assert
      expect(component.type).toBe('text');
      expect(component.placeholder).toBe('');
      expect(component.label).toBe('');
      expect(component.required).toBe(false);
      expect(component.disabled).toBe(false);
      expect(component.readonly).toBe(false);
      expect(component.size).toBe('md');
      expect(component.iconPosition).toBe('left');
      expect(component.showPasswordToggle).toBe(false);
      expect(component.value).toBe('');
      expect(component.showPassword).toBe(false);
      expect(component.isFocused).toBe(false);
    });
  });

  describe('Signals y Computed Values', () => {
    it('debería actualizar el signal de valor correctamente', () => {
      // Act
      component.writeValue('test value');

      // Assert
      expect(component.value).toBe('test value');
    });

    it('debería actualizar el signal de foco correctamente', () => {
      // Act
      component.onFocus(new FocusEvent('focus'));

      // Assert
      expect(component.isFocused).toBe(true);
    });

    it('debería actualizar el signal de mostrar contraseña', () => {
      // Arrange
      expect(component.showPassword).toBe(false);

      // Act
      component.togglePasswordVisibility();

      // Assert
      expect(component.showPassword).toBe(true);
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
      expect(classes).toContain('input-field');
      expect(classes).toContain('input-lg');
      expect(classes).toContain('input-error');
      expect(classes).toContain('input-disabled');
    });

    it('debería incluir clases de icono correctamente', () => {
      // Arrange
      component.icon = Search;
      component.iconPosition = 'left';

      // Act
      const classes = component.inputClasses();

      // Assert
      expect(classes).toContain('input-with-left-icon');
    });

    it('debería incluir clase de toggle de contraseña', () => {
      // Arrange
      component.type = 'password';
      component.showPasswordToggle = true;

      // Act
      const classes = component.inputClasses();

      // Assert
      expect(classes).toContain('input-with-password-toggle');
    });
  });

  describe('ControlValueAccessor', () => {
    it('debería escribir valor correctamente', () => {
      // Arrange
      const testValue = 'test input value';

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
      component.onInput({ target: { value: 'new value' } } as any);

      // Assert
      expect(mockCallback).toHaveBeenCalledWith('new value');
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
      component.onInput({ target: { value: 'new input value' } } as any);

      // Assert
      expect(emitSpy).toHaveBeenCalledWith('new input value');
      expect(component.value).toBe('new input value');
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

  describe('Toggle de Contraseña', () => {
    it('debería cambiar el tipo de input cuando se toggle la contraseña', () => {
      // Arrange
      component.type = 'password';
      expect(component.inputType).toBe('password');

      // Act
      component.togglePasswordVisibility();

      // Assert
      expect(component.showPassword).toBe(true);
      expect(component.inputType).toBe('text');
    });

    it('debería mantener el tipo original cuando no es password', () => {
      // Arrange
      component.type = 'email';

      // Act
      component.togglePasswordVisibility();

      // Assert
      expect(component.inputType).toBe('email');
    });

    it('debería alternar entre mostrar y ocultar contraseña', () => {
      // Arrange
      component.type = 'password';
      expect(component.showPassword).toBe(false);

      // Act
      component.togglePasswordVisibility();
      expect(component.showPassword).toBe(true);

      component.togglePasswordVisibility();
      expect(component.showPassword).toBe(false);
    });
  });

  describe('Diferentes Tipos de Input', () => {
    it('debería manejar tipo email correctamente', () => {
      // Arrange
      component.type = 'email';

      // Act
      const inputType = component.inputType;

      // Assert
      expect(inputType).toBe('email');
    });

    it('debería manejar tipo number correctamente', () => {
      // Arrange
      component.type = 'number';
      component.min = 0;
      component.max = 100;

      // Act
      const inputType = component.inputType;

      // Assert
      expect(inputType).toBe('number');
    });

    it('debería manejar tipo tel correctamente', () => {
      // Arrange
      component.type = 'tel';

      // Act
      const inputType = component.inputType;

      // Assert
      expect(inputType).toBe('tel');
    });

    it('debería manejar tipo url correctamente', () => {
      // Arrange
      component.type = 'url';

      // Act
      const inputType = component.inputType;

      // Assert
      expect(inputType).toBe('url');
    });
  });

  describe('Integración con FormControl', () => {
    it('debería funcionar correctamente con FormControl', () => {
      // Arrange
      const formControl = new FormControl('initial value');

      // Act
      component.writeValue(formControl.value);
      fixture.detectChanges();

      // Assert
      expect(component.value).toBe('initial value');
    });

    it('debería actualizar FormControl cuando cambia el valor', () => {
      // Arrange
      const formControl = new FormControl('');
      let changedValue = '';
      formControl.valueChanges.subscribe(value => {
        changedValue = value;
      });

      // Act
      component.registerOnChange(value => formControl.setValue(value));
      component.onInput({ target: { value: 'updated value' } } as any);

      // Assert
      expect(changedValue).toBe('updated value');
    });
  });

  describe('Renderizado con @if', () => {
    it('debería mostrar label cuando se proporciona', () => {
      // Arrange
      component.label = 'Nombre de usuario';
      fixture.detectChanges();

      // Act
      const labelElement = fixture.nativeElement.querySelector('.input-label');

      // Assert
      expect(labelElement).toBeTruthy();
      expect(labelElement.textContent).toContain('Nombre de usuario');
    });

    it('debería ocultar label cuando no se proporciona', () => {
      // Arrange
      component.label = '';
      fixture.detectChanges();

      // Act
      const labelElement = fixture.nativeElement.querySelector('.input-label');

      // Assert
      expect(labelElement).toBeFalsy();
    });

    it('debería mostrar asterisco cuando es requerido', () => {
      // Arrange
      component.label = 'Campo requerido';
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
      component.errorMessage = 'Campo requerido';
      fixture.detectChanges();

      // Act
      const errorElement = fixture.nativeElement.querySelector('.input-error-message');

      // Assert
      expect(errorElement).toBeTruthy();
      expect(errorElement.textContent).toContain('Campo requerido');
    });

    it('debería mostrar mensaje de ayuda cuando no hay error', () => {
      // Arrange
      component.helpText = 'Ingresa tu nombre de usuario';
      component.errorMessage = '';
      fixture.detectChanges();

      // Act
      const helpElement = fixture.nativeElement.querySelector('.input-help');

      // Assert
      expect(helpElement).toBeTruthy();
      expect(helpElement.textContent).toContain('Ingresa tu nombre de usuario');
    });

    it('debería mostrar toggle de contraseña para tipo password', () => {
      // Arrange
      component.type = 'password';
      component.showPasswordToggle = true;
      fixture.detectChanges();

      // Act
      const toggleElement = fixture.nativeElement.querySelector('.input-password-toggle');

      // Assert
      expect(toggleElement).toBeTruthy();
    });

    it('debería ocultar toggle de contraseña para otros tipos', () => {
      // Arrange
      component.type = 'text';
      component.showPasswordToggle = true;
      fixture.detectChanges();

      // Act
      const toggleElement = fixture.nativeElement.querySelector('.input-password-toggle');

      // Assert
      expect(toggleElement).toBeFalsy();
    });
  });

  describe('Renderizado con @defer', () => {
    it('debería mostrar icono izquierdo cuando se configura', () => {
      // Arrange
      component.icon = Search;
      component.iconPosition = 'left';
      fixture.detectChanges();

      // Act
      const iconElement = fixture.nativeElement.querySelector('.input-icon-left');

      // Assert
      expect(iconElement).toBeTruthy();
    });

    it('debería mostrar icono derecho cuando se configura', () => {
      // Arrange
      component.icon = Search;
      component.iconPosition = 'right';
      fixture.detectChanges();

      // Act
      const iconElement = fixture.nativeElement.querySelector('.input-icon-right');

      // Assert
      expect(iconElement).toBeTruthy();
    });

    it('debería ocultar iconos cuando no se proporcionan', () => {
      // Arrange
      component.icon = null;
      fixture.detectChanges();

      // Act
      const iconElements = fixture.nativeElement.querySelectorAll('.input-icon');

      // Assert
      expect(iconElements.length).toBe(0);
    });
  });

  describe('Diferentes Tamaños', () => {
    it('debería aplicar clases de tamaño pequeño', () => {
      // Arrange
      component.size = 'sm';

      // Act
      const classes = component.inputClasses();

      // Assert
      expect(classes).toContain('input-sm');
    });

    it('debería aplicar clases de tamaño mediano', () => {
      // Arrange
      component.size = 'md';

      // Act
      const classes = component.inputClasses();

      // Assert
      expect(classes).toContain('input-md');
    });

    it('debería aplicar clases de tamaño grande', () => {
      // Arrange
      component.size = 'lg';

      // Act
      const classes = component.inputClasses();

      // Assert
      expect(classes).toContain('input-lg');
    });
  });

  describe('Performance y Optimización', () => {
    it('debería actualizar computed values eficientemente', () => {
      // Arrange
      const initialClasses = component.inputClasses();

      // Act
      component.errorMessage = 'Error';
      component.disabled = true;
      component.size = 'lg';

      // Assert
      const updatedClasses = component.inputClasses();
      expect(updatedClasses).not.toBe(initialClasses);
      expect(updatedClasses).toContain('input-error');
      expect(updatedClasses).toContain('input-disabled');
      expect(updatedClasses).toContain('input-lg');
    });

    it('debería manejar múltiples cambios de estado sin problemas', () => {
      // Act & Assert - No debería lanzar errores
      expect(() => {
        component.writeValue('test');
        component.onFocus(new FocusEvent('focus'));
        component.errorMessage = 'Error';
        component.disabled = true;
        component.type = 'password';
        component.togglePasswordVisibility();
        component.onBlur(new FocusEvent('blur'));
        component.errorMessage = '';
        component.disabled = false;
      }).not.toThrow();
    });

    it('debería manejar cambios rápidos de estado eficientemente', () => {
      // Act & Assert - No debería lanzar errores
      expect(() => {
        for (let i = 0; i < 100; i++) {
          component.writeValue(`value-${i}`);
          component.onFocus(new FocusEvent('focus'));
          component.onBlur(new FocusEvent('blur'));
        }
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

    it('debería manejar cambios de tipo dinámicos', () => {
      // Arrange
      component.type = 'text';
      expect(component.inputType).toBe('text');

      // Act
      component.type = 'password';
      component.togglePasswordVisibility();

      // Assert
      expect(component.inputType).toBe('text');
      expect(component.showPassword).toBe(true);
    });

    it('debería manejar iconos dinámicos', () => {
      // Arrange
      component.icon = Search;
      component.iconPosition = 'left';
      let classes = component.inputClasses();
      expect(classes).toContain('input-with-left-icon');

      // Act
      component.iconPosition = 'right';
      classes = component.inputClasses();

      // Assert
      expect(classes).toContain('input-with-right-icon');
      expect(classes).not.toContain('input-with-left-icon');
    });
  });

  describe('Accesibilidad', () => {
    it('debería tener aria-label correcto en toggle de contraseña', () => {
      // Arrange
      component.type = 'password';
      component.showPasswordToggle = true;
      fixture.detectChanges();

      // Act
      const toggleButton = fixture.nativeElement.querySelector('.input-password-toggle');
      const ariaLabel = toggleButton.getAttribute('aria-label');

      // Assert
      expect(ariaLabel).toBe('Mostrar contraseña');
    });

    it('debería actualizar aria-label cuando cambia el estado de mostrar contraseña', () => {
      // Arrange
      component.type = 'password';
      component.showPasswordToggle = true;
      fixture.detectChanges();

      // Act
      component.togglePasswordVisibility();
      fixture.detectChanges();

      const toggleButton = fixture.nativeElement.querySelector('.input-password-toggle');
      const ariaLabel = toggleButton.getAttribute('aria-label');

      // Assert
      expect(ariaLabel).toBe('Ocultar contraseña');
    });
  });
});
