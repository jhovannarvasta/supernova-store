import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { OverlayService } from '../../services/overlay.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const overlayService = inject(OverlayService);
  
  return next(req).pipe(catchError((error: HttpErrorResponse) => {

    if (error.status === 401) {
      return throwError(() => error);
    }

    switch(error.status) {

      case 400:
        overlayService.show({ title: 'Error', message: 'Bad request', type: 'message' });
        break;
      case 403:
      overlayService.show({ title: 'Error', message: 'Forbidden', type: 'message' });
        break;
      case 404:
        overlayService.show({ title: 'Error', message: 'Not found', type: 'message' });
        break;
      case 500:
        overlayService.show({ title: 'Error', message: 'Internal Server Error', type: 'message' });
        break;
      default:
        overlayService.show({ title: 'Error', message: 'Unexpected error', type: 'message' });
    }

    return throwError(()=> error);
  }));
};
