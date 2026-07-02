import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { PhotosEntity } from '../+state/photos.models';

const API_URL = 'https://nhan.nflow.dev.nuclent.com/v1/f/conversation';

const POST_MSG_URL = 'https://nhan.nflow.dev.nuclent.com/v1/f/addMessage';

@Injectable({
  providedIn: 'root',
})
export class LoadPhotosService {
  constructor(private http: HttpClient) {}

  handleMap(res: unknown): PhotosEntity[] {
    if (!res || typeof res !== 'object' || !('messages' in res)) {
      throw new Error('Invalid API response: missing messages field');
    }
    const messages = (res as { messages: unknown }).messages;
    if (!Array.isArray(messages)) {
      throw new Error('Invalid API response: messages is not an array');
    }
    return messages.map((x: Record<string, unknown>) => ({
      ...x,
      id: x['guid'],
    })) as unknown as PhotosEntity[];
  }

  handleError(error: HttpErrorResponse): Observable<never> {
    const message =
      error.status === 0
        ? 'Unable to reach the server. Please check your connection.'
        : `Server error: ${error.status} - ${error.statusText}`;
    return throwError(() => new Error(message));
  }

  restPost(url: string, body: unknown): Observable<PhotosEntity[]> {
    return this.http.post(url, body).pipe(
      map((res: unknown) => this.handleMap(res)),
      catchError((err) => {
        if (err instanceof HttpErrorResponse) {
          return this.handleError(err);
        }
        return throwError(() => err);
      })
    );
  }

  getAll(): Observable<PhotosEntity[]> {
    return this.restPost(API_URL, null);
  }

  postMessage(message: string): Observable<unknown> {
    return this.http.post(POST_MSG_URL, { message }).pipe(
      catchError((err: HttpErrorResponse) => {
        return this.handleError(err);
      })
    );
  }
}
