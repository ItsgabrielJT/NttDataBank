import { TestBed } from '@angular/core/testing';
import { ViewContainerRef, ComponentRef } from '@angular/core';
import { NotificationService } from './notification.service';
import {
  NotificationComponent,
  NotificationConfig,
} from '../components/notification/notification.component';

describe('NotificationService', () => {
  let service: NotificationService;
  let mockViewContainerRef: jest.Mocked<ViewContainerRef>;
  let mockComponentRef: jest.Mocked<ComponentRef<NotificationComponent>>;
  let mockNotificationComponent: jest.Mocked<NotificationComponent>;

  beforeEach(() => {
    mockNotificationComponent = {
      config: {} as NotificationConfig,
      closed: {
        subscribe: jest.fn(),
      } as any,
    } as any;

    mockComponentRef = {
      instance: mockNotificationComponent,
      destroy: jest.fn(),
    } as any;

    mockViewContainerRef = {
      createComponent: jest.fn().mockReturnValue(mockComponentRef),
    } as any;

    TestBed.configureTestingModule({
      providers: [NotificationService],
    });

    service = TestBed.inject(NotificationService);
  });

  describe('setContainer', () => {
    it('debería establecer el contenedor correctamente', () => {
      
      service.setContainer(mockViewContainerRef);

      
      expect((service as any).container).toBe(mockViewContainerRef);
    });
  });

  describe('show', () => {
    beforeEach(() => {
      service.setContainer(mockViewContainerRef);
    });

    it('debería crear y mostrar una notificación exitosamente', () => {
      
      const config: NotificationConfig = {
        type: 'success',
        title: 'Éxito',
        message: 'Operación completada',
        duration: 5000,
        showCloseButton: true,
        position: 'top-right',
      };

      
      const result = service.show(config);

      
      expect(mockViewContainerRef.createComponent).toHaveBeenCalledWith(NotificationComponent);
      expect(mockComponentRef.instance.config).toEqual(config);
      expect(mockNotificationComponent.closed.subscribe).toHaveBeenCalled();
      expect(result).toBe(mockComponentRef);
    });

    it('debería manejar el cierre de notificación correctamente', () => {
      
      const config: NotificationConfig = {
        type: 'info',
        title: 'Info',
        message: 'Mensaje informativo',
        duration: 3000,
        showCloseButton: true,
        position: 'top-right',
      };

      let closedCallback: () => void;
      mockNotificationComponent.closed.subscribe.mockImplementation((callback: () => void) => {
        closedCallback = callback;
      });

      
      service.show(config);
      closedCallback!();

      
      expect(mockComponentRef.destroy).toHaveBeenCalled();
    });

    it('debería retornar null cuando el contenedor no está establecido', () => {
      
      const serviceWithoutContainer = new NotificationService();
      const config: NotificationConfig = {
        type: 'error',
        title: 'Error',
        message: 'Error message',
        duration: 0,
        showCloseButton: true,
        position: 'top-right',
      };

      
      const result = serviceWithoutContainer.show(config);

      
      expect(result).toBeNull();
    });

    it('debería agregar la notificación al array de notificaciones', () => {
      
      const config: NotificationConfig = {
        type: 'warning',
        title: 'Advertencia',
        message: 'Mensaje de advertencia',
        duration: 7000,
        showCloseButton: true,
        position: 'top-right',
      };

      
      service.show(config);

      
      expect((service as any).notifications).toContain(mockComponentRef);
    });
  });

  describe('success', () => {
    beforeEach(() => {
      service.setContainer(mockViewContainerRef);
    });

    it('debería crear una notificación de éxito con configuración por defecto', () => {
      
      const title = 'Operación exitosa';
      const message = 'El producto se ha creado correctamente';

      
      const result = service.success(title, message);

      
      expect(mockViewContainerRef.createComponent).toHaveBeenCalledWith(NotificationComponent);
      expect(mockComponentRef.instance.config).toEqual({
        type: 'success',
        title,
        message,
        duration: 5000,
        showCloseButton: true,
        position: 'top-right',
      });
      expect(result).toBe(mockComponentRef);
    });

    it('debería crear una notificación de éxito con duración personalizada', () => {
      
      const title = 'Éxito';
      const message = 'Mensaje de éxito';
      const duration = 3000;

      
      service.success(title, message, duration);

      
      expect(mockComponentRef.instance.config).toEqual({
        type: 'success',
        title,
        message,
        duration,
        showCloseButton: true,
        position: 'top-right',
      });
    });
  });

  describe('error', () => {
    beforeEach(() => {
      service.setContainer(mockViewContainerRef);
    });

    it('debería crear una notificación de error con configuración por defecto', () => {
      
      const title = 'Error';
      const message = 'Ha ocurrido un error';

      
      const result = service.error(title, message);

      
      expect(mockViewContainerRef.createComponent).toHaveBeenCalledWith(NotificationComponent);
      expect(mockComponentRef.instance.config).toEqual({
        type: 'error',
        title,
        message,
        duration: 0, // errors do not close automatically
        showCloseButton: true,
        position: 'top-right',
      });
      expect(result).toBe(mockComponentRef);
    });

    it('debería crear una notificación de error con duración personalizada', () => {
      
      const title = 'Error crítico';
      const message = 'Error crítico del sistema';
      const duration = 10000;

      
      service.error(title, message, duration);

      
      expect(mockComponentRef.instance.config).toEqual({
        type: 'error',
        title,
        message,
        duration,
        showCloseButton: true,
        position: 'top-right',
      });
    });
  });

  describe('warning', () => {
    beforeEach(() => {
      service.setContainer(mockViewContainerRef);
    });

    it('debería crear una notificación de advertencia con configuración por defecto', () => {
      
      const title = 'Advertencia';
      const message = 'Mensaje de advertencia';

      
      const result = service.warning(title, message);

      
      expect(mockViewContainerRef.createComponent).toHaveBeenCalledWith(NotificationComponent);
      expect(mockComponentRef.instance.config).toEqual({
        type: 'warning',
        title,
        message,
        duration: 7000,
        showCloseButton: true,
        position: 'top-right',
      });
      expect(result).toBe(mockComponentRef);
    });

    it('debería crear una notificación de advertencia con duración personalizada', () => {
      
      const title = 'Advertencia importante';
      const message = 'Mensaje de advertencia importante';
      const duration = 10000;

      
      service.warning(title, message, duration);

      
      expect(mockComponentRef.instance.config).toEqual({
        type: 'warning',
        title,
        message,
        duration,
        showCloseButton: true,
        position: 'top-right',
      });
    });
  });

  describe('info', () => {
    beforeEach(() => {
      service.setContainer(mockViewContainerRef);
    });

    it('debería crear una notificación informativa con configuración por defecto', () => {
      
      const title = 'Información';
      const message = 'Mensaje informativo';

      
      const result = service.info(title, message);

      
      expect(mockViewContainerRef.createComponent).toHaveBeenCalledWith(NotificationComponent);
      expect(mockComponentRef.instance.config).toEqual({
        type: 'info',
        title,
        message,
        duration: 5000,
        showCloseButton: true,
        position: 'top-right',
      });
      expect(result).toBe(mockComponentRef);
    });

    it('debería crear una notificación informativa con duración personalizada', () => {
      
      const title = 'Información importante';
      const message = 'Mensaje informativo importante';
      const duration = 8000;

      
      service.info(title, message, duration);

      
      expect(mockComponentRef.instance.config).toEqual({
        type: 'info',
        title,
        message,
        duration,
        showCloseButton: true,
        position: 'top-right',
      });
    });
  });

  describe('clear', () => {
    beforeEach(() => {
      service.setContainer(mockViewContainerRef);
    });

    it('debería limpiar todas las notificaciones', () => {
      
      const mockComponentRef1 = {
        destroy: jest.fn(),
        instance: { config: null, closed: { subscribe: jest.fn() } },
      } as any;
      const mockComponentRef2 = {
        destroy: jest.fn(),
        instance: { config: null, closed: { subscribe: jest.fn() } },
      } as any;

      mockViewContainerRef.createComponent
        .mockReturnValueOnce(mockComponentRef1)
        .mockReturnValueOnce(mockComponentRef2);

      service.show({
        type: 'info',
        title: 'Test 1',
        message: 'Message 1',
        duration: 1000,
        showCloseButton: true,
        position: 'top-right',
      });
      service.show({
        type: 'success',
        title: 'Test 2',
        message: 'Message 2',
        duration: 1000,
        showCloseButton: true,
        position: 'top-right',
      });

      
      service.clear();

      
      expect(mockComponentRef1.destroy).toHaveBeenCalled();
      expect(mockComponentRef2.destroy).toHaveBeenCalled();
      expect((service as any).notifications).toEqual([]);
    });

    it('debería manejar el caso cuando no hay notificaciones', () => {
      expect(() => service.clear()).not.toThrow();
      expect((service as any).notifications).toEqual([]);
    });
  });

  describe('removeNotification', () => {
    beforeEach(() => {
      service.setContainer(mockViewContainerRef);
    });

    it('debería remover una notificación específica del array', () => {
      
      const mockComponentRef1 = {
        destroy: jest.fn(),
        instance: { config: null, closed: { subscribe: jest.fn() } },
      } as any;
      const mockComponentRef2 = {
        destroy: jest.fn(),
        instance: { config: null, closed: { subscribe: jest.fn() } },
      } as any;

      mockViewContainerRef.createComponent
        .mockReturnValueOnce(mockComponentRef1)
        .mockReturnValueOnce(mockComponentRef2);

      service.show({
        type: 'info',
        title: 'Test 1',
        message: 'Message 1',
        duration: 1000,
        showCloseButton: true,
        position: 'top-right',
      });
      service.show({
        type: 'success',
        title: 'Test 2',
        message: 'Message 2',
        duration: 1000,
        showCloseButton: true,
        position: 'top-right',
      });

      
      (service as any).removeNotification(mockComponentRef1);

      
      expect(mockComponentRef1.destroy).toHaveBeenCalled();
      expect((service as any).notifications).toHaveLength(1);
      expect((service as any).notifications).toContain(mockComponentRef2);
    });

    it('debería manejar el caso cuando la notificación no existe en el array', () => {
      
      const nonExistentRef = { destroy: jest.fn() } as any;

      
      (service as any).removeNotification(nonExistentRef);

      
      expect(nonExistentRef.destroy).toHaveBeenCalled();
      expect((service as any).notifications).toEqual([]);
    });
  });

  describe('Edge cases', () => {
    it('debería manejar múltiples notificaciones del mismo tipo', () => {
      
      service.setContainer(mockViewContainerRef);

      
      service.success('Éxito 1', 'Mensaje 1');
      service.success('Éxito 2', 'Mensaje 2');
      service.error('Error 1', 'Mensaje de error 1');

      
      expect(mockViewContainerRef.createComponent).toHaveBeenCalledTimes(3);
      expect((service as any).notifications).toHaveLength(3);
    });

    it('debería manejar notificaciones con mensajes vacíos', () => {
      
      service.setContainer(mockViewContainerRef);

      
      service.info('Título', '');

      
      expect(mockComponentRef.instance.config).toEqual({
        type: 'info',
        title: 'Título',
        message: '',
        duration: 5000,
        showCloseButton: true,
        position: 'top-right',
      });
    });

    it('debería manejar notificaciones con títulos muy largos', () => {
      
      service.setContainer(mockViewContainerRef);
      const longTitle = 'A'.repeat(1000);

      
      service.warning(longTitle, 'Mensaje');

      
      expect(mockComponentRef.instance.config.title).toBe(longTitle);
    });
  });
});
