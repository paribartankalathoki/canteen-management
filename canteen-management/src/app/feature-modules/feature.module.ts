import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FeatureModulesComponent } from './feature-modules.component';
import {FeatureRoutingModule} from "@/feature-modules/feature-routing.module";
import { ThemeModule } from '@/base-layout/theme.module';
import { DashboardComponent } from './dashboard/dashboard.component';


@NgModule({
  declarations: [
    FeatureModulesComponent,
    DashboardComponent
  ],
  imports: [
    CommonModule,
    FeatureRoutingModule,
    ThemeModule.forChild(),
  ]
})
export class FeatureModules { }
