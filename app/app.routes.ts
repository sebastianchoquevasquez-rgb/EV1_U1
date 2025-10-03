import { Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component';
import { SobreMiComponent } from './sobre-mi/sobre-mi.component';
import { MisHabilidadesComponent } from './mis-habilidades/mis-habilidades.component';

const routes: Routes = [
  { path: '', component: InicioComponent }, // Ruta raíz
  { path: 'sobre-mi', component: SobreMiComponent },
  { path: 'mis-habilidades', component: MisHabilidadesComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
