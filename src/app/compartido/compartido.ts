import { inject, Service } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Sesion } from '../../usuario/interfaces/sesion';

@Service()
export class Compartido {

  private readonly snackBar = inject(MatSnackBar);

  mostrarAlerta(mensaje: string, tipo: string) {
    this.snackBar.open(mensaje, tipo, {
      horizontalPosition: 'end',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  guardarSesion(sesion: Sesion) {
    localStorage.setItem('usuarioSesion', JSON.stringify(sesion));
  }

  obtenerSesion() {
    const sesionString = localStorage.getItem('usuarioSesion');
    const usuarioToken = JSON.parse(sesionString!);
    return usuarioToken;
  }

  eliminarSesion() {
    localStorage.removeItem('usuarioSesion');
  }

}
