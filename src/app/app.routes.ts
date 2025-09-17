import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule) },
    { path: 'principal', loadChildren: () => import('./principal/principal.module').then(m => m.PrincipalModule) },
];
