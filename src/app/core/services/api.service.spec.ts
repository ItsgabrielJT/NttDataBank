import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpParams, HttpHeaders } from '@angular/common/http';
import { ApiService } from './api.service';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  const mockData = { id: '1', name: 'Test Product' };
  const mockUrl = '/api/test';
  const mockHeaders = new HttpHeaders({ 'Content-Type': 'application/json' });
  const mockParams = new HttpParams().set('page', '1');

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiService],
    });

    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('GET requests', () => {
    it('debería realizar una petición GET sin parámetros', () => {
      const expectedUrl = mockUrl;

      
      service.get(mockUrl).subscribe(response => {
        expect(response).toEqual(mockData);
      });

      
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');
      expect(req.request.params.keys().length).toBe(0);
      req.flush(mockData);
    });

    it('debería realizar una petición GET con parámetros', () => {
      
      const expectedUrl = mockUrl;

      
      service.get(mockUrl, mockParams).subscribe(response => {
        expect(response).toEqual(mockData);
      });

      
      const req = httpMock.expectOne(`${expectedUrl}?page=1`);
      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('page')).toBe('1');
      req.flush(mockData);
    });

    it('debería realizar una petición GET con headers', () => {
      
      const expectedUrl = mockUrl;

      
      service.get(mockUrl, undefined, mockHeaders).subscribe(response => {
        expect(response).toEqual(mockData);
      });

      
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');
      expect(req.request.headers.get('Content-Type')).toBe('application/json');
      req.flush(mockData);
    });
  });

  describe('POST requests', () => {
    it('debería realizar una petición POST con body', () => {
      
      const expectedUrl = mockUrl;
      const requestBody = { name: 'New Product' };

      
      service.post(mockUrl, requestBody).subscribe(response => {
        expect(response).toEqual(mockData);
      });

      
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(requestBody);
      req.flush(mockData);
    });

    it('debería realizar una petición POST con headers', () => {
      
      const expectedUrl = mockUrl;
      const requestBody = { name: 'New Product' };

      
      service.post(mockUrl, requestBody, mockHeaders).subscribe(response => {
        expect(response).toEqual(mockData);
      });

      
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.headers.get('Content-Type')).toBe('application/json');
      req.flush(mockData);
    });
  });

  describe('PUT requests', () => {
    it('debería realizar una petición PUT con body', () => {
      
      const expectedUrl = mockUrl;
      const requestBody = { id: '1', name: 'Updated Product' };

      
      service.put(mockUrl, requestBody).subscribe(response => {
        expect(response).toEqual(mockData);
      });

      
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(requestBody);
      req.flush(mockData);
    });
  });

  describe('DELETE requests', () => {
    it('debería realizar una petición DELETE', () => {
      
      const expectedUrl = mockUrl;

      
      service.delete(mockUrl).subscribe(response => {
        expect(response).toEqual(mockData);
      });

      
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('DELETE');
      req.flush(mockData);
    });

    it('debería realizar una petición DELETE con headers', () => {
      
      const expectedUrl = mockUrl;

      
      service.delete(mockUrl, mockHeaders).subscribe(response => {
        expect(response).toEqual(mockData);
      });

      
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('DELETE');
      expect(req.request.headers.get('Content-Type')).toBe('application/json');
      req.flush(mockData);
    });
  });

  describe('PATCH requests', () => {
    it('debería realizar una petición PATCH con body', () => {
      
      const expectedUrl = mockUrl;
      const requestBody = { name: 'Partially Updated Product' };

      
      service.patch(mockUrl, requestBody).subscribe(response => {
        expect(response).toEqual(mockData);
      });

      
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('PATCH');
      expect(req.request.body).toEqual(requestBody);
      req.flush(mockData);
    });
  });

  describe('Error handling', () => {
    it('debería manejar errores HTTP correctamente', () => {
      
      const expectedUrl = mockUrl;
      const errorMessage = 'Server Error';

      service.get(mockUrl).subscribe({
        next: () => fail('Debería haber fallado'),
        error: error => {
          expect(error.status).toBe(500);
          expect(error.statusText).toBe(errorMessage);
        },
      });

      const req = httpMock.expectOne(expectedUrl);
      req.flush(errorMessage, { status: 500, statusText: errorMessage });
    });
  });
});
