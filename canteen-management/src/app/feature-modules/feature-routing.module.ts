import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FeatureModulesComponent } from '@/feature-modules/feature-modules.component';
import { DashboardComponent } from './dashboard/dashboard.component';

const routes: Routes = [
  {
    path: '',
    component: FeatureModulesComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },

      {
        path: 'item-modules',
        loadChildren: () =>
          import('./items-modules/items.module').then((m) => m.ItemsModule),
      },
      {
        path: 'qr-code',
        loadChildren: () =>
          import('./qr-code-modules/qr-code.module').then(
            (m) => m.QrCodeModule
          ),
        // canActivate: [AuthGuard],
      },
      {
        path: 'order-modules',
        loadChildren: () =>
          import('./order-modules/order.module').then((m) => m.OrderModule),
        // canActivate: [AuthGuard],
      },
      {
        path: 'items-modules',
        loadChildren: () =>
          import('./items-modules/items.module').then((m) => m.ItemsModule),
        // canActivate: [AuthGuard],
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: '**', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FeatureRoutingModule {}
