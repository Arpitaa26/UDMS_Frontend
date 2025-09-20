import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin/admin.component';
import { SideberComponent } from './include/sideber/sideber.component';


@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  declarations: [
    AdminComponent,
SideberComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
  ],
  exports:[
    SideberComponent
  ]
})
export class AdminModule { }
