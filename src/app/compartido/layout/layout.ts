
import { Component, inject, OnInit, signal } from '@angular/core';

import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

import {
  MatSidenav,
  MatSidenavContainer,
  MatSidenavContent
} from '@angular/material/sidenav';

import { MatToolbar } from '@angular/material/toolbar';

import {
  MatListItem,
  MatListItemIcon,
  MatListItemTitle,
  MatNavList
} from '@angular/material/list';

import { Router, RouterLink, RouterOutlet } from '@angular/router';

import { Compartido } from '../compartido';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    MatToolbar,
    MatIcon,
    MatIconButton,
    MatSidenav,
    MatSidenavContent,
    MatSidenavContainer,
    MatNavList,
    MatListItem,
    MatListItemTitle,
    MatListItemIcon,
    RouterOutlet,
    RouterLink
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout implements OnInit {

  private readonly router = inject(Router);
  private readonly compartidoService = inject(Compartido);

  protected username = signal('');

  ngOnInit(): void {
    const usuarioToken = this.compartidoService.obtenerSesion();

    if (usuarioToken != null) {
      this.username.set(usuarioToken.username);
    }
  }

  cerrarSesion(): void {
    this.compartidoService.eliminarSesion();
    this.router.navigate(['login']);
  }
}

