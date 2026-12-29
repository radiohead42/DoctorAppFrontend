import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IApiResponse } from '../../../interfaces/api-response';
import { IEspecialidad } from '../interfaces/especialidad';

@Service()
export class Especialidad {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = environment.apiUrl + 'Especialidad/';

  lista(): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(`${this.baseUrl}`);
  }

  crear(request: IEspecialidad): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(`${this.baseUrl}`, request);
  }

  editar(request: IEspecialidad): Observable<IApiResponse> {
    return this.http.put<IApiResponse>(`${this.baseUrl}`, request);
  }

  eliminar(id: number): Observable<IApiResponse> {
    return this.http.delete<IApiResponse>(`${this.baseUrl}/${id}`);
  }
}
