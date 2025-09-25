import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import {
  NotificationComponent,
  NotificationConfig,
  NotificationType,
} from './notification.component';

describe('NotificationComponent', () => {
  let component: NotificationComponent;
  let fixture: ComponentFixture<NotificationComponent>;

  const defaultConfig: NotificationConfig = {
    type: 'info',
    title: 'Test Title',
    message: 'Test Message',
    duration: 5000,
    showCloseButton: true,
    position: 'top-right',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NotificationComponent);
    component = fixture.componentInstance;
    component.config = defaultConfig;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default config values', () => {
    const newComponent = new NotificationComponent();
    expect(newComponent.config.type).toBe('info');
    expect(newComponent.config.title).toBe('');
    expect(newComponent.config.message).toBe('');
    expect(newComponent.config.duration).toBe(5000);
    expect(newComponent.config.showCloseButton).toBe(true);
    expect(newComponent.config.position).toBe('top-right');
  });

  describe('config setter and getter', () => {
    it('should set and get config correctly', () => {
      const newConfig: NotificationConfig = {
        type: 'success',
        title: 'New Title',
        message: 'New Message',
        duration: 3000,
        showCloseButton: false,
        position: 'bottom-left',
      };

      component.config = newConfig;
      expect(component.config).toEqual(newConfig);
    });
  });

  describe('isVisible getter', () => {
    it('should return false initially', () => {
      expect(component.isVisible).toBe(false);
    });
  });

  describe('notificationClasses computed', () => {
    it('should return basic notification classes', () => {
      const classes = component.notificationClasses();
      expect(classes).toContain('notification');
      expect(classes).toContain('notification-info');
      expect(classes).toContain('notification-top-right');
    });

    it('should include type-specific class', () => {
      component.config = { ...defaultConfig, type: 'success' };
      const classes = component.notificationClasses();
      expect(classes).toContain('notification-success');
    });

    it('should include position-specific class', () => {
      component.config = { ...defaultConfig, position: 'bottom-left' };
      const classes = component.notificationClasses();
      expect(classes).toContain('notification-bottom-left');
    });

    it('should include visible class when visible', () => {
      component['_isVisible'].set(true);
      const classes = component.notificationClasses();
      expect(classes).toContain('notification-visible');
    });
  });

  describe('icon computed', () => {
    it('should return CheckCircle for success type', () => {
      component.config = { ...defaultConfig, type: 'success' };
      expect(component.icon()).toBe(component.CheckCircle);
    });

    it('should return AlertCircle for error type', () => {
      component.config = { ...defaultConfig, type: 'error' };
      expect(component.icon()).toBe(component.AlertCircle);
    });

    it('should return AlertTriangle for warning type', () => {
      component.config = { ...defaultConfig, type: 'warning' };
      expect(component.icon()).toBe(component.AlertTriangle);
    });

    it('should return AlertCircle for info type', () => {
      component.config = { ...defaultConfig, type: 'info' };
      expect(component.icon()).toBe(component.AlertCircle);
    });
  });

  describe('typeLabel computed', () => {
    it('should return correct label for success type', () => {
      component.config = { ...defaultConfig, type: 'success' };
      expect(component.typeLabel()).toBe('Éxito');
    });

    it('should return correct label for error type', () => {
      component.config = { ...defaultConfig, type: 'error' };
      expect(component.typeLabel()).toBe('Error');
    });

    it('should return correct label for warning type', () => {
      component.config = { ...defaultConfig, type: 'warning' };
      expect(component.typeLabel()).toBe('Advertencia');
    });

    it('should return correct label for info type', () => {
      component.config = { ...defaultConfig, type: 'info' };
      expect(component.typeLabel()).toBe('Información');
    });
  });

  describe('ngOnInit', () => {
    it('should set isVisible to true after 100ms', fakeAsync(() => {
      component.ngOnInit();
      expect(component.isVisible).toBe(false);

      tick(100);
      expect(component.isVisible).toBe(true);
    }));

    it('should set auto-close timer when duration is provided', fakeAsync(() => {
      jest.spyOn(component, 'close');
      component.config = { ...defaultConfig, duration: 1000 };

      component.ngOnInit();
      tick(100); // Wait for visibility
      tick(1000); // Wait for auto-close

      expect(component.close).toHaveBeenCalled();
    }));

    it('should not set auto-close timer when duration is 0', fakeAsync(() => {
      jest.spyOn(component, 'close');
      component.config = { ...defaultConfig, duration: 0 };

      component.ngOnInit();
      tick(100); // Wait for visibility
      tick(5000); // Wait longer than default duration

      expect(component.close).not.toHaveBeenCalled();
    }));

    it('should not set auto-close timer when duration is not provided', fakeAsync(() => {
      jest.spyOn(component, 'close');
      component.config = { ...defaultConfig, duration: undefined };

      component.ngOnInit();
      tick(100); // Wait for visibility
      tick(5000); // Wait longer than default duration

      expect(component.close).not.toHaveBeenCalled();
    }));
  });

  describe('ngOnDestroy', () => {
    it('should clear auto-close timer', () => {
      component.config = { ...defaultConfig, duration: 1000 };
      component.ngOnInit();

      jest.spyOn(window, 'clearTimeout');
      component.ngOnDestroy();

      expect(window.clearTimeout).toHaveBeenCalled();
    });

    it('should not throw error when no timer is set', () => {
      expect(() => component.ngOnDestroy()).not.toThrow();
    });
  });

  describe('close method', () => {
    it('should set isVisible to false and emit closed event', fakeAsync(() => {
      jest.spyOn(component.closed, 'emit');
      component['_isVisible'].set(true);

      component.close();
      expect(component.isVisible).toBe(false);

      tick(300);
      expect(component.closed.emit).toHaveBeenCalled();
    }));
  });

  describe('onClick method', () => {
    it('should emit clicked event', () => {
      jest.spyOn(component.clicked, 'emit');

      component.onClick();

      expect(component.clicked.emit).toHaveBeenCalled();
    });
  });

  describe('template rendering', () => {
    it('should render with default config', () => {
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.notification')).toBeTruthy();
    });

    it('should render with custom config', () => {
      component.config = {
        type: 'success',
        title: 'Success Title',
        message: 'Success Message',
        duration: 3000,
        showCloseButton: false,
        position: 'bottom-center',
      };
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.textContent).toContain('Success Title');
      expect(compiled.textContent).toContain('Success Message');
    });
  });
});
