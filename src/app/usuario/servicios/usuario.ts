import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ILogin } from '../../../usuario/interfaces/login';
import { Observable } from 'rxjs';
import { Sesion } from '../../../usuario/interfaces/sesion';

@Service()
export class Usuario {

  private readonly baseUrl: string = environment.apiUrl + 'usuario/';
  private readonly http = inject(HttpClient);

  iniciarSesion(request: ILogin): Observable<Sesion> {
    return this.http.post<Sesion>(`${this.baseUrl}login`, request);
  }

}
