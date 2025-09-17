import { Component } from '@angular/core';
import { Usuario } from '../../models/usuarios.model';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register-entrenador',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register-entrenador.component.html',
  styleUrl: './register-entrenador.component.css'
})
export class RegisterEntrenadorComponent {
constructor( private router: Router){}
  pwNoCoinciden = false;

  miFormulario = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.maxLength(50)]),
    apellido: new FormControl('', [Validators.required, Validators.maxLength(50)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    nick: new FormControl('', [Validators.required, Validators.maxLength(50)]),
    contraseña: new FormControl('', [Validators.required]),
    contraseña2: new FormControl('', [Validators.required]),
    boton: new FormControl('')
    
  });

  pwIguales(): boolean {
    return this.miFormulario.get('contraseña')?.value === this.miFormulario.get('contraseña2')?.value;
  }

  enviar() {
    if (this.miFormulario.valid && this.pwIguales()) {   
        const usuario: Usuario = {
        email: this.miFormulario.value.email,
        pw: this.miFormulario.value.contraseña,
        apellido: this.miFormulario.value.apellido,
        nombre: this.miFormulario.value.nombre,
        nick: this.miFormulario.value.nick
      };
      this.mostrarMensaje();
    } else {
      if(this.miFormulario.invalid){
      console.log('Error maquina.')
      this.miFormulario.markAllAsTouched();
    }else if(!this.pwIguales()){
      console.log("Las contraseñas no coinciden")
      this.miFormulario.markAllAsTouched()
    }else{
      console.log("Error!!")
      this.miFormulario.markAllAsTouched()
    }
    }
  }

  mostrarMensaje() {
    window.alert('Su perfil será revisado por nuestros especialistas, hasta que sea aprobado puede disfrutar de el resto de nuestras funciones como cliente.');
      this.router.navigate(['/inicio']);
  }

}
