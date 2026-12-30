import { MatCard, MatCardModule } from '@angular/material/card';
import { MatDivider } from '@angular/material/list';
import {
  MatHeaderRow,
  MatRow,
  MatTable,
  MatTableDataSource,
  MatTableModule,
} from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { AfterViewInit, Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { IEspecialidad } from '../../interfaces/especialidad';
import { Especialidad } from '../../servicios/especialidad';
import { Compartido } from '../../../compartido/compartido';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { ModalEspecialidad } from '../../modales/modal-especialidad/modal-especialidad';
import { MatAnchor, MatIconButton } from '@angular/material/button';
import Swal from 'sweetalert2';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

@Component({
  imports: [
    MatCardModule,
    MatDivider,
    MatTableModule,
    MatPaginatorModule,
    MatTableModule,
    MatTable,
    MatCard,
    MatHeaderRow,
    MatPaginatorModule,
    MatRow,
    MatIcon,
    MatAnchor,
    MatIconButton,
    MatFormField,
    MatLabel,
    MatInput,
  ],
  selector: 'app-listado-especialidad',
  styleUrl: './listado-especialidad.scss',
  templateUrl: './listado-especialidad.html',
})
export class ListadoEspecialidad implements OnInit, AfterViewInit {
  private readonly especialidadServicio = inject(Especialidad);
  private readonly compartidoService = inject(Compartido);
  private dialog = inject(MatDialog);

  protected displayedColumns: string[] = [
    'nombreEspecialidad',
    'descripcion',
    'estado',
    'acciones',
  ];

  protected dataInicial: IEspecialidad[] = [];

  protected dataSource = new MatTableDataSource(this.dataInicial);

  protected dataInicials = signal<IEspecialidad[]>([]);
  protected dataSourceS = signal(new MatTableDataSource(this.dataInicials()));

  @ViewChild(MatPaginator) paginacionTabla!: MatPaginator;

  aplicarFiltroListado(event: Event){
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSourceS().filter = filterValue.trim().toLowerCase();
    if(this.dataSourceS().paginator){
      this.dataSourceS().paginator?.firstPage();
    }
  }

  removerEspecialidad(especialidad: IEspecialidad) {
    Swal.fire({
      title: 'Desea eiminar la especialidad?',
      text: especialidad.nombreEspecialidad,
      icon: 'warning',
      confirmButtonColor: '#F70854',
      confirmButtonText: 'Si, eliminar',
      showCancelButton: true,
      cancelButtonColor: '#FB8DB0',
      cancelButtonText: 'Cancelar',
    }).then((resultado) => {
      if (resultado.isConfirmed) {
        this.especialidadServicio.eliminar(especialidad.id).subscribe({
          next: (data) => {
            if (data.isExitoso) {
              this.compartidoService.mostrarAlerta('La especialidad fue eliminada', 'Complerado');
              this.obtenerEspecialidades();
            } else {
              this.compartidoService.mostrarAlerta('No se pudo eliminar la especialidad', 'Error');
            }
          },
          error: () => {
            this.compartidoService.mostrarAlerta('Error al eliminar registro', 'Error');
          },
        });
      }
    });
  }

  nuevaEspecialidad() {
    this.dialog
      .open(ModalEspecialidad, { disableClose: true, width: '400px', maxWidth: '95vw' })
      .afterClosed()
      .subscribe((resultado) => {
        if (resultado === true) {
          this.obtenerEspecialidades();
        }
      });
  }

  editarEspecialidad(especialidad: IEspecialidad) {
    this.dialog
      .open(ModalEspecialidad, {
        disableClose: true,
        width: '400px',
        maxWidth: '95vw',
        data: especialidad,
      })
      .afterClosed()
      .subscribe((resultado) => {
        if (resultado === true) {
          this.obtenerEspecialidades();
        }
      });
  }

  obtenerEspecialidades() {
    this.especialidadServicio.lista().subscribe({
      next: (data) => {
        if (data.isExitoso) {
          this.dataInicials.set(data.resultado);
          this.dataSourceS.set(new MatTableDataSource<IEspecialidad>(data.resultado));
        } else {
          this.compartidoService.mostrarAlerta('No se encontraron datos', 'Advertencia');
        }
      },
      error: () => {
        this.compartidoService.mostrarAlerta('No se encontraron datos', 'Advertencia');
      },
    });
  }

  ngOnInit(): void {
    this.obtenerEspecialidades();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginacionTabla;
  }
}
