import { TestBed } from '@angular/core/testing';
import {
  HttpRequest,
  HttpHandler,
  HttpErrorResponse,
  HttpEvent,
  provideHttpClient,
} from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { errorInterceptor } from './error.interceptor';
import { NotificationService } from '@shared/services/notification.service';

describe('ErrorInterceptor', () => {
  let notificationService: jest.Mocked<NotificationService>;
  let mockRequest: HttpRequest<any>;
  let mockHandler: jest.MockedFunction<HttpHandler>;

  beforeEach(() => {
    const notificationSpy = {
      error: jest.fn(),
      success: jest.fn(),
      warning: jest.fn(),
      info: jest.fn(),
      show: jest.fn(),
      setContainer: jest.fn(),
    };

    TestBed.configureTestingModule({
      providers: [{ provide: NotificationService, useValue: notificationSpy }, provideHttpClient()],
    });

    notificationService = TestBed.inject(NotificationService) as jest.Mocked<NotificationService>;
    mockRequest = new HttpRequest('GET', '/test');
    mockHandler = jest.fn();
  });

  it('should be created', () => {
    expect(errorInterceptor).toBeTruthy();
  });

  it('should handle 400 error', done => {
    const error = new HttpErrorResponse({
      status: 400,
      statusText: 'Bad Request',
      url: '/test',
    });

    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        error: err => {
          expect(err).toBe(error);
          expect(notificationService.error).toHaveBeenCalledWith(
            'Error',
            'Solicitud incorrecta. Verifica los datos enviados.'
          );
          done();
        },
      });
    });
  });

  it('should handle 401 error', done => {
    const error = new HttpErrorResponse({
      status: 401,
      statusText: 'Unauthorized',
      url: '/test',
    });

    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        error: err => {
          expect(err).toBe(error);
          expect(notificationService.error).toHaveBeenCalledWith(
            'Error',
            'No autorizado. Por favor, inicia sesión nuevamente.'
          );
          done();
        },
      });
    });
  });

  it('should handle 403 error', done => {
    const error = new HttpErrorResponse({
      status: 403,
      statusText: 'Forbidden',
      url: '/test',
    });

    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        error: err => {
          expect(err).toBe(error);
          expect(notificationService.error).toHaveBeenCalledWith(
            'Error',
            'No tienes permisos para realizar esta acción.'
          );
          done();
        },
      });
    });
  });

  it('should handle 404 error', done => {
    const error = new HttpErrorResponse({
      status: 404,
      statusText: 'Not Found',
      url: '/test',
    });

    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        error: err => {
          expect(err).toBe(error);
          expect(notificationService.error).toHaveBeenCalledWith('Error', 'Recurso no encontrado.');
          done();
        },
      });
    });
  });

  it('should handle 409 error', done => {
    const error = new HttpErrorResponse({
      status: 409,
      statusText: 'Conflict',
      url: '/test',
    });

    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        error: err => {
          expect(err).toBe(error);
          expect(notificationService.error).toHaveBeenCalledWith(
            'Error',
            'Conflicto: El recurso ya existe o está en uso.'
          );
          done();
        },
      });
    });
  });

  it('should handle 422 error', done => {
    const error = new HttpErrorResponse({
      status: 422,
      statusText: 'Unprocessable Entity',
      url: '/test',
    });

    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        error: err => {
          expect(err).toBe(error);
          expect(notificationService.error).toHaveBeenCalledWith(
            'Error',
            'Datos de validación incorrectos.'
          );
          done();
        },
      });
    });
  });

  it('should handle 500 error', done => {
    const error = new HttpErrorResponse({
      status: 500,
      statusText: 'Internal Server Error',
      url: '/test',
    });

    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        error: err => {
          expect(err).toBe(error);
          expect(notificationService.error).toHaveBeenCalledWith(
            'Error',
            'Error interno del servidor. Intenta nuevamente más tarde.'
          );
          done();
        },
      });
    });
  });

  it('should handle 0 error (connection error)', done => {
    const error = new HttpErrorResponse({
      status: 0,
      statusText: 'Unknown Error',
      url: '/test',
    });

    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        error: err => {
          expect(err).toBe(error);
          expect(notificationService.error).toHaveBeenCalledWith(
            'Error',
            'Error de conexión. Verifica tu conexión a internet.'
          );
          done();
        },
      });
    });
  });

  it('should handle error with custom message from error.error.message', done => {
    const error = new HttpErrorResponse({
      status: 418,
      statusText: "I'm a teapot",
      url: '/test',
      error: { message: 'Custom error message' },
    });

    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        error: err => {
          expect(err).toBe(error);
          expect(notificationService.error).toHaveBeenCalledWith('Error', 'Custom error message');
          done();
        },
      });
    });
  });

  it('should handle error with custom message from error.message', done => {
    const error = new HttpErrorResponse({
      status: 418,
      statusText: "I'm a teapot",
      url: '/test',
    });
    error.message = 'Custom error message from error.message';

    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        error: err => {
          expect(err).toBe(error);
          expect(notificationService.error).toHaveBeenCalledWith(
            'Error',
            'Custom error message from error.message'
          );
          done();
        },
      });
    });
  });

  it('should handle unknown error with default message', done => {
    const error = new HttpErrorResponse({
      status: 418,
      statusText: "I'm a teapot",
      url: '/test',
    });

    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        error: err => {
          expect(err).toBe(error);
          expect(notificationService.error).toHaveBeenCalledWith(
            'Error',
            "Http failure response for /test: 418 I'm a teapot"
          );
          done();
        },
      });
    });
  });

  it('should pass through successful responses', done => {
    const mockResponse = { data: 'test' };
    mockHandler.mockReturnValue(of(mockResponse as HttpEvent<any>));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(mockRequest, mockHandler).subscribe({
        next: response => {
          expect(response).toBe(mockResponse);
          expect(notificationService.error).not.toHaveBeenCalled();
          done();
        },
      });
    });
  });
});
