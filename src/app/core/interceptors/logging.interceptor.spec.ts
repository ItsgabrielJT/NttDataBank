import { TestBed } from '@angular/core/testing';
import {
  HttpRequest,
  HttpHandler,
  HttpResponse,
  HttpErrorResponse,
  HttpEvent,
  provideHttpClient,
} from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { loggingInterceptor } from './logging.interceptor';

describe('LoggingInterceptor', () => {
  let mockRequest: HttpRequest<any>;
  let mockHandler: jest.MockedFunction<HttpHandler>;
  let consoleSpy: jest.SpyInstance;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()],
    });

    mockRequest = new HttpRequest('GET', '/test');
    mockHandler = jest.fn();
    consoleSpy = jest.spyOn(console, 'group').mockImplementation();
    jest.spyOn(console, 'log').mockImplementation();
    jest.spyOn(console, 'error').mockImplementation();
    jest.spyOn(console, 'groupEnd').mockImplementation();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should be created', () => {
    expect(loggingInterceptor).toBeTruthy();
  });

  it('should log request information in development mode', done => {
    const mockResponse = new HttpResponse({ status: 200, body: { data: 'test' } });
    mockHandler.mockReturnValue(of(mockResponse));

    TestBed.runInInjectionContext(() => {
      loggingInterceptor(mockRequest, mockHandler).subscribe({
        next: () => {
          // El logging se ejecuta antes del next, así que verificamos que se llamó
          expect(console.group).toHaveBeenCalledWith('🚀 HTTP GET /test');
          expect(console.log).toHaveBeenCalledWith('Request:', {
            method: 'GET',
            url: '/test',
            headers: mockRequest.headers,
            body: mockRequest.body,
          });
          done();
        },
      });
    });
  });

  it('should log successful response', done => {
    const mockResponse = new HttpResponse({
      status: 200,
      statusText: 'OK',
      body: { data: 'test' },
    });
    mockHandler.mockReturnValue(of(mockResponse));

    TestBed.runInInjectionContext(() => {
      loggingInterceptor(mockRequest, mockHandler).subscribe({
        next: () => {
          expect(console.log).toHaveBeenCalledWith(
            'Response:',
            expect.objectContaining({
              status: 200,
              statusText: 'OK',
              duration: expect.any(String),
              body: { data: 'test' },
            })
          );
          expect(console.groupEnd).toHaveBeenCalled();
          done();
        },
      });
    });
  });

  it('should log error response', done => {
    const error = new HttpErrorResponse({
      status: 404,
      statusText: 'Not Found',
      url: '/test',
      error: { message: 'Not found' },
    });
    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      loggingInterceptor(mockRequest, mockHandler).subscribe({
        error: () => {
          expect(console.error).toHaveBeenCalledWith(
            'Error:',
            expect.objectContaining({
              status: 404,
              statusText: 'Not Found',
              duration: expect.any(String),
              error: { message: 'Not found' },
            })
          );
          expect(console.groupEnd).toHaveBeenCalled();
          done();
        },
      });
    });
  });

  it('should log generic error', done => {
    const error = new Error('Generic error');
    mockHandler.mockReturnValue(throwError(() => error));

    TestBed.runInInjectionContext(() => {
      loggingInterceptor(mockRequest, mockHandler).subscribe({
        error: () => {
          expect(console.error).toHaveBeenCalledWith(
            'Error:',
            expect.objectContaining({
              duration: expect.any(String),
              error,
            })
          );
          expect(console.groupEnd).toHaveBeenCalled();
          done();
        },
      });
    });
  });

  it('should include duration in logs', done => {
    const mockResponse = new HttpResponse({ status: 200, body: { data: 'test' } });
    mockHandler.mockReturnValue(of(mockResponse));

    TestBed.runInInjectionContext(() => {
      loggingInterceptor(mockRequest, mockHandler).subscribe({
        next: () => {
          expect(console.log).toHaveBeenCalledWith(
            'Response:',
            expect.objectContaining({
              duration: expect.stringMatching(/\d+ms/),
            })
          );
          done();
        },
      });
    });
  });

  it('should handle POST request with body', done => {
    const postRequest = new HttpRequest('POST', '/test', { name: 'test' });
    const mockResponse = new HttpResponse({ status: 201, body: { id: 1 } });
    mockHandler.mockReturnValue(of(mockResponse));

    TestBed.runInInjectionContext(() => {
      loggingInterceptor(postRequest, mockHandler).subscribe({
        next: () => {
          // El logging se ejecuta antes del next, así que verificamos que se llamó
          expect(console.group).toHaveBeenCalledWith('🚀 HTTP POST /test');
          expect(console.log).toHaveBeenCalledWith(
            'Request:',
            expect.objectContaining({
              method: 'POST',
              url: '/test',
              body: { name: 'test' },
            })
          );
          done();
        },
      });
    });
  });
});
