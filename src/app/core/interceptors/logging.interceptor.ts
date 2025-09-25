import { HttpInterceptorFn, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

/**
 * Interceptor de logging
 * Registra todas las peticiones HTTP para debugging (solo en desarrollo)
 */
export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const startTime = Date.now();

  // Solo loggear en desarrollo
  if (!environment.production) {
    console.group(`🚀 HTTP ${req.method} ${req.url}`);
    console.log('Request:', {
      method: req.method,
      url: req.url,
      headers: req.headers,
      body: req.body,
    });
  }

  return next(req).pipe(
    tap({
      next: event => {
        if (!environment.production && event instanceof HttpResponse) {
          const duration = Date.now() - startTime;
          console.log('Response:', {
            status: event.status,
            statusText: event.statusText,
            duration: `${duration}ms`,
            body: event.body,
          });
          console.groupEnd();
        }
      },
      error: error => {
        if (!environment.production) {
          const duration = Date.now() - startTime;
          if (error instanceof HttpErrorResponse) {
            console.error('Error:', {
              status: error.status,
              statusText: error.statusText,
              duration: `${duration}ms`,
              error: error.error,
            });
          } else {
            console.error('Error:', {
              duration: `${duration}ms`,
              error: error,
            });
          }
          console.groupEnd();
        }
      },
    })
  );
};
