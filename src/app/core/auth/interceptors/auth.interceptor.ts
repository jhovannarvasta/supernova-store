import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, finalize, Observable, shareReplay, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { OverlayService } from '../../services/overlay.service';


let refreshRequest$: Observable<void> | null = null;

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const overlayService = inject(OverlayService);

  if (req.url.includes('/refresh') ||
      req.url.includes('/login') ||
      req.url.includes('/register')) {
      
    return next(req);
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401) {
        return throwError(() => error)
      }

      if (!refreshRequest$) {
        refreshRequest$ = authService.refresh().pipe(
          shareReplay(1),
          finalize(() => refreshRequest$ = null)
        )
      }

      return refreshRequest$.pipe(
        switchMap(()=> next(req)),
        catchError((error)=>{
          //overlayService.show({ title: 'Error', message: 'Unauthorized', type: 'message' });
          return throwError(()=> error)
        })
      )
    })
  );
};
