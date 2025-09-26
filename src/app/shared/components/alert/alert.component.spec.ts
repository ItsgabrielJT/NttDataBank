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
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.type()).toBe('info');
    expect(component.title()).toBe('');
    expect(component.message()).toBe('');
    expect(component.dismissible()).toBe(false);
    expect(component.showIcon()).toBe(true);
    expect(component.isVisible()).toBe(true);
  });

  describe('icon computed signal', () => {
    it('should return CheckCircle for success type', () => {
      fixture.componentRef.setInput('type', 'success');
      expect(component.icon()).toBe(component.CheckCircle);
    });

    it('should return AlertCircle for error type', () => {
      fixture.componentRef.setInput('type', 'error');
      expect(component.icon()).toBe(component.AlertCircle);
    });

    it('should return AlertTriangle for warning type', () => {
      fixture.componentRef.setInput('type', 'warning');
      expect(component.icon()).toBe(component.AlertTriangle);
    });

    it('should return Info for info type', () => {
      fixture.componentRef.setInput('type', 'info');
      expect(component.icon()).toBe(component.Info);
    });

    it('should return Info for default case', () => {
      fixture.componentRef.setInput('type', 'info' as AlertType);
      expect(component.icon()).toBe(component.Info);
    });
  });

  describe('alertClasses computed signal', () => {
    it('should return basic alert classes', () => {
      const classes = component.alertClasses();
      expect(classes).toContain('alert');
      expect(classes).toContain('alert-info');
    });

    it('should include type-specific class', () => {
      fixture.componentRef.setInput('type', 'success');
      const classes = component.alertClasses();
      expect(classes).toContain('alert-success');
    });

    it('should include dismissible class when dismissible is true', () => {
      fixture.componentRef.setInput('dismissible', true);
      const classes = component.alertClasses();
      expect(classes).toContain('alert-dismissible');
    });

    it('should not include dismissible class when dismissible is false', () => {
      fixture.componentRef.setInput('dismissible', false);
      const classes = component.alertClasses();
      expect(classes).not.toContain('alert-dismissible');
    });
  });

  describe('dismiss method', () => {
    it('should set isVisible to false', () => {
      expect(component.isVisible()).toBe(true);
      component.dismiss();
      expect(component.isVisible()).toBe(false);
    });
  });

  describe('Input signals', () => {
    it('should accept type input', () => {
      fixture.componentRef.setInput('type', 'error');
      expect(component.type()).toBe('error');
    });

    it('should accept title input', () => {
      fixture.componentRef.setInput('title', 'Test Title');
      expect(component.title()).toBe('Test Title');
    });

    it('should accept message input', () => {
      fixture.componentRef.setInput('message', 'Test Message');
      expect(component.message()).toBe('Test Message');
    });

    it('should accept dismissible input', () => {
      fixture.componentRef.setInput('dismissible', true);
      expect(component.dismissible()).toBe(true);
    });

    it('should accept showIcon input', () => {
      fixture.componentRef.setInput('showIcon', false);
      expect(component.showIcon()).toBe(false);
    });
  });

  describe('template rendering', () => {
    it('should render with default values', () => {
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert')).toBeTruthy();
      expect(compiled.querySelector('.alert-info')).toBeTruthy();
    });

    it('should render with custom type', () => {
      fixture.componentRef.setInput('type', 'success');
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert-success')).toBeTruthy();
    });

    it('should render dismissible alert when dismissible is true', () => {
      fixture.componentRef.setInput('dismissible', true);
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert-dismissible')).toBeTruthy();
    });

    it('should not render when isVisible is false', () => {
      component.dismiss();
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert')).toBeFalsy();
    });

    it('should render title when provided', () => {
      fixture.componentRef.setInput('title', 'Test Title');
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert-title')?.textContent?.trim()).toBe('Test Title');
    });

    it('should render message when provided', () => {
      fixture.componentRef.setInput('message', 'Test Message');
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert-message')?.textContent?.trim()).toBe('Test Message');
    });

    it('should show icon when showIcon is true', () => {
      fixture.componentRef.setInput('showIcon', true);
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert-icon')).toBeTruthy();
    });

    it('should not show icon when showIcon is false', () => {
      fixture.componentRef.setInput('showIcon', false);
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.alert-icon')).toBeFalsy();
    });
  });
});
