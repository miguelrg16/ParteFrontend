import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-carga',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carga.component.html',
  styleUrl: './carga.component.css'
})
export class CargaComponent {

  progreso: number = 0;
  estadoCarga: string = 'Iniciando aplicación...';

  // Mensajes para las etapas de carga
  private mensajesCarga: string[] = [
    'Preparando la experiencia...',
    'Buscando el mejor entrenador...',
    'Conectando tus objetivos con la realidad...',
    'Un paso más cerca de tu meta...',
    'Casi listo...'
  ];
 constructor(private router: Router) { }

  ngOnInit(): void {
    this.inicio();
  }

  // Función para simular el progreso de la carga
  inicio(): void {
    let intervalo = setInterval(() => {
      this.progreso += 1;

      // Actualiza el mensaje de estado en diferentes etapas
      if (this.progreso < 20) {
        this.estadoCarga = this.mensajesCarga[0];
      } else if (this.progreso < 40) {
        this.estadoCarga = this.mensajesCarga[1];
      } else if (this.progreso < 60) {
        this.estadoCarga = this.mensajesCarga[2];
      } else if (this.progreso < 80) {
        this.estadoCarga = this.mensajesCarga[3];
      } else if (this.progreso < 100) {
        this.estadoCarga = this.mensajesCarga[4];
      } else {
        this.estadoCarga = '¡Bienvenido a SPMatch!';
        clearInterval(intervalo); // Detiene la simulación cuando llega al 100%

        // Pequeño retraso antes de redirigir para que el usuario vea el mensaje final
        setTimeout(() => {
          this.router.navigate(['/inicio']); // Redirige a tu ruta principal
        }, 500);
      }
    }, 100); // Se actualiza cada 100 milisegundos
  }
}
