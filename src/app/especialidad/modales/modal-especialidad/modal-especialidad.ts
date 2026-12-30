import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { MatButton } from '@angular/material/button';
import { MatDialogClose } from '@angular/material/dialog';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions,
} from '@angular/material/dialog';
import { Especialidad } from '../../servicios/especialidad';
import { Compartido } from '../../../compartido/compartido';
import { IEspecialidad } from '../../interfaces/especialidad';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatOption } from '@angular/material/core';

@Component({
  imports: [
    ReactiveFormsModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatFormField,
    MatLabel,
    MatInput,
    MatSelect,
    MatOption,
    MatButton,
  ],
  selector: 'app-modal-especialidad',
  styleUrl: './modal-especialidad.scss',
  templateUrl: './modal-especialidad.html',
})
export class ModalEspecialidad implements OnInit {
  private readonly modal = inject(MatDialogRef<ModalEspecialidad>);
  private readonly datosEspecialidad = inject<IEspecialidad>(MAT_DIALOG_DATA);
  private readonly especialidadServicio = inject(Especialidad);
  private readonly compartidoServicio = inject(Compartido);
  private readonly fb = inject(FormBuilder);

  protected titulo = signal('Agregar');
  protected nombreBoton = signal('Guardar');

  protected readonly formEspecialidad = this.fb.nonNullable.group({
    nombreEspecialidad: ['', Validators.required],
    descripcion: ['', Validators.required],
    estado: ['1', Validators.required],
  });

  ngOnInit(): void {
    if (this.datosEspecialidad != null) {
      this.formEspecialidad.patchValue({
        nombreEspecialidad: this.datosEspecialidad.nombreEspecialidad,
        descripcion: this.datosEspecialidad.descripcion,
        estado: this.datosEspecialidad.estado.toString(),
      });
    }

    if (this.datosEspecialidad != null) {
      this.titulo.set('Editar');
      this.nombreBoton.set('Actualizar');
    }
  }

  crearModificarEspecialida() {
    if (this.formEspecialidad.invalid) {
      return;
    }

    const formValue = this.formEspecialidad.getRawValue();

    const especialidad: IEspecialidad = {
      id: this.datosEspecialidad == null ? 0 : this.datosEspecialidad.id,
      nombreEspecialidad: formValue.nombreEspecialidad,
      descripcion: formValue.descripcion,
      estado: parseInt(formValue.estado),
    };
    if (this.datosEspecialidad == null) {
      this.especialidadServicio.crear(especialidad).subscribe({
        next: (data) => {
          if (data.isExitoso) {
            this.compartidoServicio.mostrarAlerta(
              'La especialidad ha sido grabada con exito',
              'Completado',
            );
            this.modal.close(true);
          } else {
            this.compartidoServicio.mostrarAlerta('No se pudo guardar la especialidad', 'Error');
          }
        },
        error: () => {
          this.compartidoServicio.mostrarAlerta('Ocurrio un error al guardar la alerta', 'Error');
        },
      });
    } else {
      this.especialidadServicio.editar(especialidad).subscribe({
        next: (data) => {
          if (data.isExitoso) {
            this.compartidoServicio.mostrarAlerta(
              'La especialidad ha sido actualizada con exito',
              'Completado',
            );
            this.modal.close(true);
          } else {
            this.compartidoServicio.mostrarAlerta('No se pudo actualizar la especialidad', 'Error');
          }
        },
        error: () => {
          this.compartidoServicio.mostrarAlerta('Ocurrio un error al guardar la alerta', 'Error');
        },
      });
    }
  }
}
