import { NgModule } from '@angular/core';

import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { InicioComponent } from './inicio/inicio.component';
import { RegisterClienteComponent } from './register-cliente/register-cliente.component';
import { RegisterEntrenadorComponent } from './register-entrenador/register-entrenador.component';
import { CargaComponent } from './carga/carga.component';


const routes: Routes = [
    { path: '', component: CargaComponent},
    { path: 'inicio', component: InicioComponent},
    { path: 'login', component: LoginComponent},
    { path: 'registerCli', component: RegisterClienteComponent},
    { path: 'registerEnt', component: RegisterEntrenadorComponent},

];


@NgModule({

imports: [RouterModule.forChild(routes)],

exports: [RouterModule]

})

export class AuthRoutingModule { }