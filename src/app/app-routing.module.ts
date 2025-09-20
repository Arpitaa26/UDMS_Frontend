import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './dashboard/admin/admin/admin.component';


const routes: Routes = [
  {
    // path:'',component:LoginComponent
    path:'',loadChildren:()=>import('./login/login.module').then((m)=>m.LoginModule),
  },

  {
    path: 'admin',
    loadChildren: () => import('./dashboard/admin/admin.module').then(module => module.AdminModule)
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
