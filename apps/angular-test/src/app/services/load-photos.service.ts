import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class LoadPhotosService {
  constructor(private http: HttpClient) {}
  handleMap(res: any) {
    return res.messages.map((x: any) => ({ ...x, ...{ id: x.guid } }));
  }
  handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(error.message));
  }
  restPost(url: string, body: any): Observable<any> {
    return this.http.post(url, body).pipe(
      map((res: any) => this.handleMap(res)),
      catchError((err) => {
        return this.handleError(err);
      })
    );
  }
  getAll(): Observable<any> {
    return this.restPost(environment.apiUrl, null);
  }
  postMessage(message: string): Observable<any> {
    return this.http.post(environment.postMessageUrl, { message }).pipe(
      catchError((err) => {
        return this.handleError(err);
      })
    );
  }
}
