import { HttpHeaders, HttpInterceptorFn } from '@angular/common/http';
import { Token } from '../token/token';
import { inject } from '@angular/core';


export const httpTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenService = inject(Token);
  const token = tokenService.getToken();

  if (token) {
    const request = req.clone({
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    })

    return next(request);
      
  }

  return next(req);
};
