import { TestBed } from '@angular/core/testing';
import { HttpRequest, HttpHandler, HttpEvent, provideHttpClient } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { loadingInterceptor } from './loading.interceptor';
import { LoadingService } from '@shared/services/loading.service';

describe('LoadingInterceptor', () => {
  let loadingService: jest.Mocked<LoadingService>;
  let mockRequest: HttpRequest<any>;
  let mockHandler: jest.MockedFunction<HttpHandler>;

  beforeEach(() => {
    const loadingSpy = {
      show: jest.fn(),
      hide: jest.fn(),
      forceHide: jest.fn(),
      isLoading: jest.fn(),
      loading$: of(false),
    };

    TestBed.configureTestingModule({
      providers: [{ provide: LoadingService, useValue: loadingSpy }, provideHttpClient()],
    });

    loadingService = TestBed.inject(LoadingService) as jest.Mocked<LoadingService>;
    mockRequest = new HttpRequest('GET', '/test');
    mockHandler = jest.fn();
  });

  it('should be created', () => {
    expect(loadingInterceptor).toBeTruthy();
  });

  it('should show loading when request starts', done => {
    const mockResponse = { data: 'test' };
    mockHandler.mockReturnValue(of(mockResponse as HttpEvent<any>));

    TestBed.runInInjectionContext(() => {
      loadingInterceptor(mockRequest, mockHandler).subscribe({
        next: () => {
          expect(loadingService.show).toHaveBeenCalled();
          done();
        },
      });
    });
  });

  it('should hide loading when request completes successfully', done => {
    const mockResponse = { data: 'test' };
    mockHandler.mockReturnValue(of(mockResponse as HttpEvent<any>));

    TestBed.runInInjectionContext(() => {
      loadingInterceptor(mockRequest, mockHandler).subscribe({
        next: () => {
          // El finalize se ejecuta después del next, así que verificamos que show fue llamado
          expect(loadingService.show).toHaveBeenCalled();
          // Esperamos un poco para que finalize se ejecute
          setTimeout(() => {
            expect(loadingService.hide).toHaveBeenCalled();
            done();
          }, 0);
        },
      });
    });
  });

  it('should hide loading when request fails', done => {
    const error = new Error('Test error');
    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      loadingInterceptor(mockRequest, mockHandler).subscribe({
        error: () => {
          // El finalize se ejecuta después del error, así que verificamos que show fue llamado
          expect(loadingService.show).toHaveBeenCalled();
          // Esperamos un poco para que finalize se ejecute
          setTimeout(() => {
            expect(loadingService.hide).toHaveBeenCalled();
            done();
          }, 0);
        },
      });
    });
  });

  it('should call show and hide methods', done => {
    const mockResponse = { data: 'test' };
    mockHandler.mockReturnValue(of(mockResponse as HttpEvent<any>));

    TestBed.runInInjectionContext(() => {
      loadingInterceptor(mockRequest, mockHandler).subscribe({
        next: () => {
          expect(loadingService.show).toHaveBeenCalled();
          // Esperamos un poco para que finalize se ejecute
          setTimeout(() => {
            expect(loadingService.hide).toHaveBeenCalled();
            done();
          }, 0);
        },
      });
    });
  });
});
