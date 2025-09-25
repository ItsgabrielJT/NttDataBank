import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoadingService } from '@shared/services/loading.service';

/**
 * Interceptor de loading
 * Muestra/oculta automáticamente el indicador de carga durante las peticiones HTTP
 */
export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);

  // Mostrar loading al iniciar la petición
  loadingService.show();

  return next(req).pipe(
    finalize(() => {
      // Ocultar loading cuando la petición termine (exitosa o con error)
      loadingService.hide();
    })
  );
};
