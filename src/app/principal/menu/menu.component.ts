import { Component } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Deporte } from '../../models/deportes.model';
import { DeportesService } from '../../services/deportes.service';


@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatButtonModule, MatIconModule, ScrollingModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {

  deportes: Deporte[] = [];
  deportesFiltrados: Deporte[] = [];
  seleccionados: Deporte[] = [];
  desplegado = false;

  constructor(private ds: DeportesService) {}

  ngOnInit(): void {
    this.ds.getDeportes().subscribe(d => {
      this.deportes = d;
      this.deportesFiltrados = [...this.deportes]; // inicializar lista
    });
  }

  desplegar(): void {
    this.desplegado = !this.desplegado;
  }

  seleccionarOpcion(opcion: Deporte): void {

    const yaSeleccionado = this.seleccionados.find(d => d.id == opcion.id);

    if (yaSeleccionado) {
      // Si ya estaba seleccionado, lo quitamos
      this.seleccionados = this.seleccionados.filter(d => d.id !== opcion.id);
    } else {
      // Si no está seleccionado y hay menos de 3, lo añadimos
      if (this.seleccionados.length < 3) {
        this.seleccionados.push(opcion);
        console.log('Opción seleccionada:', opcion);
      } else {
        alert('Solo puedes seleccionar un máximo de 3 deportes.');
      }
    }
  }

  filtrarDeportes(termino: string): void {
    const texto = (termino || '').toLowerCase();
    this.deportesFiltrados = this.deportes.filter(deporte =>
      deporte.nombre.toLowerCase().includes(texto)
    );
  }
}

