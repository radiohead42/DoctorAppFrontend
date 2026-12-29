import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('DoctorAppFrontend');
  protected readonly httpClient = inject(HttpClient);
  usuarios: any;

  ngOnInit(): void {
    this.httpClient.get('http://localhost:5185/api/Usuario').subscribe({
      next: (data) => {
        this.usuarios = data;
        console.log('Usuarios obtenidos:', this.usuarios);
      },
      error: (error) => {
        console.error('Error al obtener los usuarios:', error);
      },
    });
  }
}
