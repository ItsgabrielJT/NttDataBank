import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfirmationModalComponent } from './confirmation-modal.component';

describe('ConfirmationModalComponent', () => {
  let component: ConfirmationModalComponent;
  let fixture: ComponentFixture<ConfirmationModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmationModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmationModalComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.isOpen).toBe(false);
    expect(component.title).toBe('Confirmar Eliminación');
    expect(component.message).toBe('');
    expect(component.confirmText).toBe('Eliminar');
    expect(component.cancelText).toBe('Cancelar');
    expect(component.type).toBe('danger');
    expect(component.isLoading).toBe(false);
  });

  describe('onConfirm method', () => {
    it('should emit confirmed event when not loading', () => {
      jest.spyOn(component.confirmed, 'emit');
      component.isLoading = false;

      component.onConfirm();

      expect(component.confirmed.emit).toHaveBeenCalled();
    });

    it('should not emit confirmed event when loading', () => {
      jest.spyOn(component.confirmed, 'emit');
      component.isLoading = true;

      component.onConfirm();

      expect(component.confirmed.emit).not.toHaveBeenCalled();
    });
  });

  describe('onCancel method', () => {
    it('should emit cancelled event when not loading', () => {
      jest.spyOn(component.cancelled, 'emit');
      component.isLoading = false;

      component.onCancel();

      expect(component.cancelled.emit).toHaveBeenCalled();
    });

    it('should not emit cancelled event when loading', () => {
      jest.spyOn(component.cancelled, 'emit');
      component.isLoading = true;

      component.onCancel();

      expect(component.cancelled.emit).not.toHaveBeenCalled();
    });
  });

  describe('onBackdropClick method', () => {
    it('should call onCancel when target equals currentTarget', () => {
      jest.spyOn(component, 'onCancel');
      const mockEvent = {
        target: 'backdrop',
        currentTarget: 'backdrop',
      } as any;

      component.onBackdropClick(mockEvent);

      expect(component.onCancel).toHaveBeenCalled();
    });

    it('should not call onCancel when target does not equal currentTarget', () => {
      jest.spyOn(component, 'onCancel');
      const mockEvent = {
        target: 'modal-content',
        currentTarget: 'backdrop',
      } as any;

      component.onBackdropClick(mockEvent);

      expect(component.onCancel).not.toHaveBeenCalled();
    });
  });

  describe('Input properties', () => {
    it('should accept isOpen input', () => {
      component.isOpen = true;
      expect(component.isOpen).toBe(true);
    });

    it('should accept title input', () => {
      component.title = 'Custom Title';
      expect(component.title).toBe('Custom Title');
    });

    it('should accept message input', () => {
      component.message = 'Custom message';
      expect(component.message).toBe('Custom message');
    });

    it('should accept confirmText input', () => {
      component.confirmText = 'Yes';
      expect(component.confirmText).toBe('Yes');
    });

    it('should accept cancelText input', () => {
      component.cancelText = 'No';
      expect(component.cancelText).toBe('No');
    });

    it('should accept type input', () => {
      component.type = 'warning';
      expect(component.type).toBe('warning');
    });

    it('should accept isLoading input', () => {
      component.isLoading = true;
      expect(component.isLoading).toBe(true);
    });
  });

  describe('template rendering', () => {
    it('should not render modal when isOpen is false', () => {
      component.isOpen = false;
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.modal')).toBeFalsy();
    });

    it('should render modal when isOpen is true', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.modal-overlay')).toBeTruthy();
    });

    it('should render with custom title', () => {
      component.isOpen = true;
      component.title = 'Custom Title';
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.textContent).toContain('Custom Title');
    });

    it('should render with custom message', () => {
      component.isOpen = true;
      component.message = 'Custom message';
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.textContent).toContain('Custom message');
    });

    it('should render with custom confirm text', () => {
      component.isOpen = true;
      component.confirmText = 'Yes';
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.textContent).toContain('Yes');
    });

    it('should render with custom cancel text', () => {
      component.isOpen = true;
      component.cancelText = 'No';
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.textContent).toContain('No');
    });
  });
});
