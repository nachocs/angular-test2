import { TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { LoadPhotosService } from './load-photos.service';

describe('LoadPhotosService', () => {
  let service: LoadPhotosService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(LoadPhotosService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('handleMap', () => {
    it('should map messages to include id from guid', () => {
      const response = {
        messages: [
          { guid: '1', name: 'Photo 1', createdAt: '2024-01-01', from: 'u1' },
          { guid: '2', name: 'Photo 2', createdAt: '2024-01-02', from: 'u2' },
        ],
      };

      const result = service.handleMap(response);

      expect(result.length).toBe(2);
      expect(result[0].id).toBe('1');
      expect(result[0].guid).toBe('1');
      expect(result[1].id).toBe('2');
    });
  });

  describe('handleError', () => {
    it('should return a throwError observable', (done) => {
      const errorResponse = { message: 'Test error' } as any;

      service.handleError(errorResponse).subscribe({
        error: (err) => {
          expect(err.message).toBe('Test error');
          done();
        },
      });
    });
  });

  describe('getAll', () => {
    it('should make a POST request to the conversation API', () => {
      const mockResponse = {
        messages: [
          { guid: '1', name: 'Photo 1', createdAt: '2024-01-01', from: 'u1' },
        ],
      };

      service.getAll().subscribe((result) => {
        expect(result.length).toBe(1);
        expect(result[0].id).toBe('1');
      });

      const req = httpMock.expectOne(
        'https://nhan.nflow.dev.nuclent.com/v1/f/conversation'
      );
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toBeNull();
      req.flush(mockResponse);
    });

    it('should handle HTTP error', (done) => {
      service.getAll().subscribe({
        error: (err) => {
          expect(err).toBeTruthy();
          done();
        },
      });

      const req = httpMock.expectOne(
        'https://nhan.nflow.dev.nuclent.com/v1/f/conversation'
      );
      req.flush('Error', { status: 500, statusText: 'Server Error' });
    });
  });

  describe('postMessage', () => {
    it('should make a POST request to the addMessage API', () => {
      const message = 'Hello world';

      service.postMessage(message).subscribe();

      const req = httpMock.expectOne(
        'https://nhan.nflow.dev.nuclent.com/v1/f/addMessage'
      );
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ message: 'Hello world' });
      req.flush({});
    });

    it('should handle HTTP error on postMessage', (done) => {
      service.postMessage('test').subscribe({
        error: (err) => {
          expect(err).toBeTruthy();
          done();
        },
      });

      const req = httpMock.expectOne(
        'https://nhan.nflow.dev.nuclent.com/v1/f/addMessage'
      );
      req.flush('Error', { status: 400, statusText: 'Bad Request' });
    });
  });

  describe('restPost', () => {
    it('should make a POST request and map the response', () => {
      const mockResponse = {
        messages: [
          { guid: '1', name: 'Test', createdAt: '2024-01-01', from: 'user' },
        ],
      };

      service.restPost('https://example.com/api', { key: 'val' }).subscribe((result) => {
        expect(result.length).toBe(1);
        expect(result[0].id).toBe('1');
      });

      const req = httpMock.expectOne('https://example.com/api');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ key: 'val' });
      req.flush(mockResponse);
    });
  });
});
