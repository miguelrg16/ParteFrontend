import { Component } from '@angular/core';
import { Usuario } from '../../models/usuarios.model';
import { Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
constructor( private router: Router){}
  pwNoCoinciden = false;

  miFormulario = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    contraseña: new FormControl('', [Validators.required]),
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
      };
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

}
