import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoadingService } from '@app/shared/services/loading.service';
import { finalize } from 'rxjs';

/**
 * Interceptor  loading
 * Shows/hides the loading indicator automatically during HTTP requests
 */
export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);

  // Show loading when the request starts
  loadingService.show();

  return next(req).pipe(
    finalize(() => {
      // Hide loading when the request ends (successful or with error)
      loadingService.hide();
    })
  );
};
