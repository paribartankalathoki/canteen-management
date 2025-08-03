import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { QrCodeRoutingModule } from './qr-code-routing.module';
import {QrCodeGeneratorComponent} from "@/feature-modules/qr-code-modules/qr-code-generator/qr-code-generator.component";
import {ThemeModule} from "@/base-layout/theme.module";


@NgModule({
  declarations: [
    QrCodeGeneratorComponent
  ],
  imports: [
    CommonModule,
    ThemeModule.forChild(),
    QrCodeRoutingModule
  ]
})
export class QrCodeModule { }
