import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { InputComponent } from './input.component';
import { LucideAngularModule, Search, Eye, EyeOff } from 'lucide-angular';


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
      
      component.writeValue('test value');

      
      expect(component.value).toBe('test value');
    });

    it('debería actualizar el signal de foco correctamente', () => {
      
      component.onFocus(new FocusEvent('focus'));

      
      expect(component.isFocused).toBe(true);
    });

    it('debería actualizar el signal de mostrar contraseña', () => {
      
      expect(component.showPassword).toBe(false);

      
      component.togglePasswordVisibility();

      
      expect(component.showPassword).toBe(true);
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

      
      expect(classes).toContain('input-field');
      expect(classes).toContain('input-lg');
      expect(classes).toContain('input-error');
      expect(classes).toContain('input-disabled');
    });

    it('debería incluir clases de icono correctamente', () => {
      
      component.icon = Search;
      component.iconPosition = 'left';

      
      const classes = component.inputClasses();

      
      expect(classes).toContain('input-with-left-icon');
    });

    it('debería incluir clase de toggle de contraseña', () => {
      
      component.type = 'password';
      component.showPasswordToggle = true;

      
      const classes = component.inputClasses();

      
      expect(classes).toContain('input-with-password-toggle');
    });
  });

  describe('ControlValueAccessor', () => {
    it('debería escribir valor correctamente', () => {
      
      const testValue = 'test input value';

      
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
      component.onInput({ target: { value: 'new value' } } as any);

      
      expect(mockCallback).toHaveBeenCalledWith('new value');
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

      
      component.onInput({ target: { value: 'new input value' } } as any);

      
      expect(emitSpy).toHaveBeenCalledWith('new input value');
      expect(component.value).toBe('new input value');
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

  describe('Toggle de Contraseña', () => {
    it('debería cambiar el tipo de input cuando se toggle la contraseña', () => {
      
      component.type = 'password';
      expect(component.inputType).toBe('password');

      
      component.togglePasswordVisibility();

      
      expect(component.showPassword).toBe(true);
      expect(component.inputType).toBe('text');
    });

    it('debería mantener el tipo original cuando no es password', () => {
      
      component.type = 'email';

      
      component.togglePasswordVisibility();

      
      expect(component.inputType).toBe('email');
    });

    it('debería alternar entre mostrar y ocultar contraseña', () => {
      
      component.type = 'password';
      expect(component.showPassword).toBe(false);

      
      component.togglePasswordVisibility();
      expect(component.showPassword).toBe(true);

      component.togglePasswordVisibility();
      expect(component.showPassword).toBe(false);
    });
  });

  describe('Diferentes Tipos de Input', () => {
    it('debería manejar tipo email correctamente', () => {
      
      component.type = 'email';

      
      const inputType = component.inputType;

      
      expect(inputType).toBe('email');
    });

    it('debería manejar tipo number correctamente', () => {
      
      component.type = 'number';
      component.min = 0;
      component.max = 100;

      
      const inputType = component.inputType;

      
      expect(inputType).toBe('number');
    });

    it('debería manejar tipo tel correctamente', () => {
      
      component.type = 'tel';

      
      const inputType = component.inputType;

      
      expect(inputType).toBe('tel');
    });

    it('debería manejar tipo url correctamente', () => {
      
      component.type = 'url';

      
      const inputType = component.inputType;

      
      expect(inputType).toBe('url');
    });
  });

  describe('Integración con FormControl', () => {
    it('debería funcionar correctamente con FormControl', () => {
      
      const formControl = new FormControl('initial value');

      
      component.writeValue(formControl.value);
      fixture.detectChanges();

      
      expect(component.value).toBe('initial value');
    });

    it('debería actualizar FormControl cuando cambia el valor', () => {
      
      const formControl = new FormControl('');
      let changedValue = '';
      formControl.valueChanges.subscribe(value => {
        changedValue = value;
      });

      
      component.registerOnChange(value => formControl.setValue(value));
      component.onInput({ target: { value: 'updated value' } } as any);

      
      expect(changedValue).toBe('updated value');
    });
  });

  describe('Renderizado con @if', () => {
    it('debería mostrar label cuando se proporciona', () => {
      
      component.label = 'Nombre de usuario';
      fixture.detectChanges();

      
      const labelElement = fixture.nativeElement.querySelector('.input-label');

      
      expect(labelElement).toBeTruthy();
      expect(labelElement.textContent).toContain('Nombre de usuario');
    });

    it('debería ocultar label cuando no se proporciona', () => {
      
      component.label = '';
      fixture.detectChanges();

      
      const labelElement = fixture.nativeElement.querySelector('.input-label');

      
      expect(labelElement).toBeFalsy();
    });

    it('debería mostrar asterisco cuando es requerido', () => {
      
      component.label = 'Campo requerido';
      component.required = true;
      fixture.detectChanges();

      
      const asteriskElement = fixture.nativeElement.querySelector('.required-asterisk');

      
      expect(asteriskElement).toBeTruthy();
      expect(asteriskElement.textContent).toBe('*');
    });

    it('debería mostrar mensaje de error cuando hay error', () => {
      
      component.errorMessage = 'Campo requerido';
      fixture.detectChanges();

      
      const errorElement = fixture.nativeElement.querySelector('.input-error-message');

      
      expect(errorElement).toBeTruthy();
      expect(errorElement.textContent).toContain('Campo requerido');
    });

    it('debería mostrar mensaje de ayuda cuando no hay error', () => {
      
      component.helpText = 'Ingresa tu nombre de usuario';
      component.errorMessage = '';
      fixture.detectChanges();

      
      const helpElement = fixture.nativeElement.querySelector('.input-help');

      
      expect(helpElement).toBeTruthy();
      expect(helpElement.textContent).toContain('Ingresa tu nombre de usuario');
    });

    it('debería mostrar toggle de contraseña para tipo password', () => {
      
      component.type = 'password';
      component.showPasswordToggle = true;
      fixture.detectChanges();

      
      const toggleElement = fixture.nativeElement.querySelector('.input-password-toggle');

      
      expect(toggleElement).toBeTruthy();
    });

    it('debería ocultar toggle de contraseña para otros tipos', () => {
      
      component.type = 'text';
      component.showPasswordToggle = true;
      fixture.detectChanges();

      
      const toggleElement = fixture.nativeElement.querySelector('.input-password-toggle');

      
      expect(toggleElement).toBeFalsy();
    });
  });

  describe('Renderizado con @defer', () => {
    it('debería mostrar icono izquierdo cuando se configura', () => {
      
      component.icon = Search;
      component.iconPosition = 'left';
      fixture.detectChanges();

      
      const iconElement = fixture.nativeElement.querySelector('.input-icon-left');

      
      expect(iconElement).toBeTruthy();
    });

    it('debería mostrar icono derecho cuando se configura', () => {
      
      component.icon = Search;
      component.iconPosition = 'right';
      fixture.detectChanges();

      
      const iconElement = fixture.nativeElement.querySelector('.input-icon-right');

      
      expect(iconElement).toBeTruthy();
    });

    it('debería ocultar iconos cuando no se proporcionan', () => {
      
      component.icon = null;
      fixture.detectChanges();

      
      const iconElements = fixture.nativeElement.querySelectorAll('.input-icon');

      
      expect(iconElements.length).toBe(0);
    });
  });

  describe('Diferentes Tamaños', () => {
    it('debería aplicar clases de tamaño pequeño', () => {
      
      component.size = 'sm';

      
      const classes = component.inputClasses();

      
      expect(classes).toContain('input-sm');
    });

    it('debería aplicar clases de tamaño mediano', () => {
      
      component.size = 'md';

      
      const classes = component.inputClasses();

      
      expect(classes).toContain('input-md');
    });

    it('debería aplicar clases de tamaño grande', () => {
      
      component.size = 'lg';

      
      const classes = component.inputClasses();

      
      expect(classes).toContain('input-lg');
    });
  });

  describe('Performance y Optimización', () => {
    it('debería actualizar computed values eficientemente', () => {
      
      const initialClasses = component.inputClasses();

      
      component.errorMessage = 'Error';
      component.disabled = true;
      component.size = 'lg';

      
      const updatedClasses = component.inputClasses();
      expect(updatedClasses).not.toBe(initialClasses);
      expect(updatedClasses).toContain('input-error');
      expect(updatedClasses).toContain('input-disabled');
      expect(updatedClasses).toContain('input-lg');
    });

    it('debería manejar múltiples cambios de estado sin problemas', () => {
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

    it('debería manejar cambios de tipo dinámicos', () => {
      
      component.type = 'text';
      expect(component.inputType).toBe('text');

      
      component.type = 'password';
      component.togglePasswordVisibility();

      
      expect(component.inputType).toBe('text');
      expect(component.showPassword).toBe(true);
    });

    it('debería manejar iconos dinámicos', () => {
      
      component.icon = Search;
      component.iconPosition = 'left';
      let classes = component.inputClasses();
      expect(classes).toContain('input-with-left-icon');

      
      component.iconPosition = 'right';
      classes = component.inputClasses();

      
      expect(classes).toContain('input-with-right-icon');
      expect(classes).not.toContain('input-with-left-icon');
    });
  });

  describe('Accesibilidad', () => {
    it('debería tener aria-label correcto en toggle de contraseña', () => {
      
      component.type = 'password';
      component.showPasswordToggle = true;
      fixture.detectChanges();

      
      const toggleButton = fixture.nativeElement.querySelector('.input-password-toggle');
      const ariaLabel = toggleButton.getAttribute('aria-label');

      
      expect(ariaLabel).toBe('Mostrar contraseña');
    });

    it('debería actualizar aria-label cuando cambia el estado de mostrar contraseña', () => {
      
      component.type = 'password';
      component.showPasswordToggle = true;
      fixture.detectChanges();

      
      component.togglePasswordVisibility();
      fixture.detectChanges();

      const toggleButton = fixture.nativeElement.querySelector('.input-password-toggle');
      const ariaLabel = toggleButton.getAttribute('aria-label');

      
      expect(ariaLabel).toBe('Ocultar contraseña');
    });
  });
});
