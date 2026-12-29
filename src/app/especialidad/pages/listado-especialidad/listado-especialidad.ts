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
import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { IEspecialidad } from '../../interfaces/especialidad';
import { Especialidad } from '../../servicios/especialidad';
import { Compartido } from '../../../compartido/compartido';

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
  ],
  selector: 'app-listado-especialidad',
  styleUrl: './listado-especialidad.scss',
  templateUrl: './listado-especialidad.html',
})
export class ListadoEspecialidad implements OnInit, AfterViewInit {
  private readonly especialidadServicio = inject(Especialidad);
  private readonly compartidoService = inject(Compartido);

  protected displayedColumns: string[] = [
    'nombreEspecialidad',
    'descripcion',
    'estado',
    'acciones',
  ];

  protected dataInicial: IEspecialidad[] = [];

  protected dataSource = new MatTableDataSource(this.dataInicial);

  @ViewChild(MatPaginator) paginacionTabla!: MatPaginator;

  obtenerEspecialidades() {
    this.especialidadServicio.lista().subscribe({
      next: (data) => {
        if (data.isExitoso) {
          this.dataSource = new MatTableDataSource(data.resultado);
          this.dataSource.paginator = this.paginacionTabla;
        } else {
          this.compartidoService.mostrarAlerta('No se encontraron datos', 'Advertencia');
        }
      },
      error: (e) => {},
    });
  }

  ngOnInit(): void {
    this.obtenerEspecialidades();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginacionTabla;
  }
}
