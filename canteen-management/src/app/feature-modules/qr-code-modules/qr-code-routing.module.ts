import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {QrCodeGeneratorComponent} from "@/feature-modules/qr-code-modules/qr-code-generator/qr-code-generator.component";

const routes: Routes = [
  {
    path: 'generator', component: QrCodeGeneratorComponent
  },
  {path: '', redirectTo: 'generator', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QrCodeRoutingModule { }
