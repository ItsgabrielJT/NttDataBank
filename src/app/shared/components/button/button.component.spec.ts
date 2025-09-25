import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent, ButtonType, ButtonSize, ButtonVariant } from './button.component';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.type).toBe('primary');
    expect(component.size).toBe('md');
    expect(component.variant).toBe('solid');
    expect(component.disabled).toBe(false);
    expect(component.loading).toBe(false);
    expect(component.fullWidth).toBe(false);
    expect(component.icon).toBe(null);
    expect(component.iconPosition).toBe('left');
    expect(component.buttonType).toBe('button');
  });

  describe('iconSize getter', () => {
    it('should return 14 for sm size', () => {
      component.size = 'sm';
      expect(component.iconSize).toBe(14);
    });

    it('should return 16 for md size', () => {
      component.size = 'md';
      expect(component.iconSize).toBe(16);
    });

    it('should return 18 for lg size', () => {
      component.size = 'lg';
      expect(component.iconSize).toBe(18);
    });
  });

  describe('onClick method', () => {
    it('should emit clicked event when not disabled and not loading', () => {
      jest.spyOn(component.clicked, 'emit');
      const mockEvent = new MouseEvent('click');

      component.onClick(mockEvent);

      expect(component.clicked.emit).toHaveBeenCalledWith(mockEvent);
    });

    it('should not emit clicked event when disabled', () => {
      jest.spyOn(component.clicked, 'emit');
      component.disabled = true;
      const mockEvent = new MouseEvent('click');

      component.onClick(mockEvent);

      expect(component.clicked.emit).not.toHaveBeenCalled();
    });

    it('should not emit clicked event when loading', () => {
      jest.spyOn(component.clicked, 'emit');
      component.loading = true;
      const mockEvent = new MouseEvent('click');

      component.onClick(mockEvent);

      expect(component.clicked.emit).not.toHaveBeenCalled();
    });

    it('should not emit clicked event when both disabled and loading', () => {
      jest.spyOn(component.clicked, 'emit');
      component.disabled = true;
      component.loading = true;
      const mockEvent = new MouseEvent('click');

      component.onClick(mockEvent);

      expect(component.clicked.emit).not.toHaveBeenCalled();
    });
  });

  describe('buttonClasses getter', () => {
    it('should return basic button classes', () => {
      const classes = component.buttonClasses;
      expect(classes).toContain('btn');
      expect(classes).toContain('btn-primary');
      expect(classes).toContain('btn-md');
      expect(classes).toContain('btn-solid');
    });

    it('should include type-specific class', () => {
      component.type = 'danger';
      const classes = component.buttonClasses;
      expect(classes).toContain('btn-danger');
    });

    it('should include size-specific class', () => {
      component.size = 'lg';
      const classes = component.buttonClasses;
      expect(classes).toContain('btn-lg');
    });

    it('should include variant-specific class', () => {
      component.variant = 'outline';
      const classes = component.buttonClasses;
      expect(classes).toContain('btn-outline');
    });

    it('should include disabled class when disabled is true', () => {
      component.disabled = true;
      const classes = component.buttonClasses;
      expect(classes).toContain('btn-disabled');
    });

    it('should include loading class when loading is true', () => {
      component.loading = true;
      const classes = component.buttonClasses;
      expect(classes).toContain('btn-loading');
    });

    it('should include full-width class when fullWidth is true', () => {
      component.fullWidth = true;
      const classes = component.buttonClasses;
      expect(classes).toContain('btn-full-width');
    });

    it('should not include disabled class when disabled is false', () => {
      component.disabled = false;
      const classes = component.buttonClasses;
      expect(classes).not.toContain('btn-disabled');
    });

    it('should not include loading class when loading is false', () => {
      component.loading = false;
      const classes = component.buttonClasses;
      expect(classes).not.toContain('btn-loading');
    });

    it('should not include full-width class when fullWidth is false', () => {
      component.fullWidth = false;
      const classes = component.buttonClasses;
      expect(classes).not.toContain('btn-full-width');
    });
  });

  describe('Input properties', () => {
    it('should accept type input', () => {
      component.type = 'secondary';
      expect(component.type).toBe('secondary');
    });

    it('should accept size input', () => {
      component.size = 'sm';
      expect(component.size).toBe('sm');
    });

    it('should accept variant input', () => {
      component.variant = 'ghost';
      expect(component.variant).toBe('ghost');
    });

    it('should accept disabled input', () => {
      component.disabled = true;
      expect(component.disabled).toBe(true);
    });

    it('should accept loading input', () => {
      component.loading = true;
      expect(component.loading).toBe(true);
    });

    it('should accept fullWidth input', () => {
      component.fullWidth = true;
      expect(component.fullWidth).toBe(true);
    });

    it('should accept icon input', () => {
      const mockIcon = {};
      component.icon = mockIcon;
      expect(component.icon).toBe(mockIcon);
    });

    it('should accept iconPosition input', () => {
      component.iconPosition = 'right';
      expect(component.iconPosition).toBe('right');
    });

    it('should accept buttonType input', () => {
      component.buttonType = 'submit';
      expect(component.buttonType).toBe('submit');
    });
  });

  describe('template rendering', () => {
    it('should render with default values', () => {
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const button = compiled.querySelector('button');
      expect(button).toBeTruthy();
      expect(button.type).toBe('button');
    });

    it('should render with custom buttonType', () => {
      component.buttonType = 'submit';
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const button = compiled.querySelector('button');
      expect(button.type).toBe('submit');
    });

    it('should render disabled button when disabled is true', () => {
      component.disabled = true;
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const button = compiled.querySelector('button');
      expect(button.disabled).toBe(true);
    });

    it('should not render disabled button when disabled is false', () => {
      component.disabled = false;
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const button = compiled.querySelector('button');
      expect(button.disabled).toBe(false);
    });
  });
});
