import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
  HttpHeaders,
  HttpResponse,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { Observable, delay, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RequestInterceptor implements HttpInterceptor {
  totalRequests: number = 0;
  constructor(private router: Router, private spinner: NgxSpinnerService) {}

  static attachTokenIntoRequestHeader(request: HttpRequest<any>) {
    let headers = new HttpHeaders();
    headers = headers.append(
      'Authorization',
      'Bearer ' + localStorage.getItem('token')
    );
    // headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('enctype', 'multipart/form-data');
    return request.clone({ headers });
  }

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    if (localStorage.getItem('token')) {
      return next.handle(req);
    } else {
      this.totalRequests++;
      if (this.totalRequests == 1) {
        this.spinner.show();
      }
      return next.handle(req).pipe(
        delay(5000),
        tap(
          (event: HttpEvent<any>) => {
            setTimeout(() => {}, 5000);
            if (event instanceof HttpResponse) {
              this.totalRequests--;
              if (this.totalRequests == 0) {
                this.spinner.hide();
              }
            }
          },
          (err: any) => {
            setTimeout(() => {}, 5000);
            if (err instanceof HttpErrorResponse) {
              this.totalRequests--;
              if (this.totalRequests == 0) {
                this.spinner.hide();
              }
              if (localStorage.getItem('token') && err.status === 401) {
                this.router.navigate(['/auth/login']);
              }
            }
          }
        )
      );
    }
  }
}
