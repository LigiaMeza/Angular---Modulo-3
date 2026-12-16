import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { PanelAdmin } from './panel-admin/panel-admin';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'admin', component: PanelAdmin, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}