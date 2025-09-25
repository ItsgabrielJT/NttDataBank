import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlertComponent, AlertType } from './alert.component';

describe('AlertComponent', () => {
  let component: AlertComponent;
  let fixture: ComponentFixture<AlertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.type).toBe('info');
    expect(component.title).toBe('');
    expect(component.message).toBe('');
    expect(component.dismissible).toBe(false);
    expect(component.showIcon).toBe(true);
    expect(component.isVisible).toBe(true);
  });

  describe('icon getter', () => {
    it('should return CheckCircle for success type', () => {
      component.type = 'success';
      expect(component.icon).toBe(component.CheckCircle);
    });

    it('should return AlertCircle for error type', () => {
      component.type = 'error';
      expect(component.icon).toBe(component.AlertCircle);
    });

    it('should return AlertTriangle for warning type', () => {
      component.type = 'warning';
      expect(component.icon).toBe(component.AlertTriangle);
    });

    it('should return Info for info type', () => {
      component.type = 'info';
      expect(component.icon).toBe(component.Info);
    });

    it('should return Info for default case', () => {
      component.type = 'info' as AlertType;
      expect(component.icon).toBe(component.Info);
    });
  });

  describe('alertClasses getter', () => {
    it('should return basic alert classes', () => {
      const classes = component.alertClasses;
      expect(classes).toContain('alert');
      expect(classes).toContain('alert-info');
    });

    it('should include type-specific class', () => {
      component.type = 'success';
      const classes = component.alertClasses;
      expect(classes).toContain('alert-success');
    });

    it('should include dismissible class when dismissible is true', () => {
      component.dismissible = true;
      const classes = component.alertClasses;
      expect(classes).toContain('alert-dismissible');
    });

    it('should not include dismissible class when dismissible is false', () => {
      component.dismissible = false;
      const classes = component.alertClasses;
      expect(classes).not.toContain('alert-dismissible');
    });
  });

  describe('dismiss method', () => {
    it('should set isVisible to false', () => {
      expect(component.isVisible).toBe(true);
      component.dismiss();
      expect(component.isVisible).toBe(false);
    });
  });

  describe('Input properties', () => {
    it('should accept type input', () => {
      component.type = 'error';
      expect(component.type).toBe('error');
    });

    it('should accept title input', () => {
      component.title = 'Test Title';
      expect(component.title).toBe('Test Title');
    });

    it('should accept message input', () => {
      component.message = 'Test Message';
      expect(component.message).toBe('Test Message');
    });

    it('should accept dismissible input', () => {
      component.dismissible = true;
      expect(component.dismissible).toBe(true);
    });

    it('should accept showIcon input', () => {
      component.showIcon = false;
      expect(component.showIcon).toBe(false);
    });
  });

  describe('template rendering', () => {
    it('should render with default values', () => {
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert')).toBeTruthy();
      expect(compiled.querySelector('.alert-info')).toBeTruthy();
    });

    it('should render with custom type', () => {
      component.type = 'success';
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert-success')).toBeTruthy();
    });

    it('should render dismissible alert when dismissible is true', () => {
      component.dismissible = true;
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert-dismissible')).toBeTruthy();
    });

    it('should not render when isVisible is false', () => {
      component.isVisible = false;
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert')).toBeFalsy();
    });
  });
});
