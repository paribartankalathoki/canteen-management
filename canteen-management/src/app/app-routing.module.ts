import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {BlankComponent} from '@pages/blank/blank.component';
import {ProfileComponent} from '@pages/profile/profile.component';
// import {RegisterComponent} from '@modules/register/register.component';
import {AuthGuard} from '@/core/guards/auth.guard';
import {NonAuthGuard} from '@/core/guards/non-auth.guard';
import {SubMenuComponent} from '@pages/main-menu/sub-menu/sub-menu.component';
import { MenuComponent } from './menu/menu.component';
import { OrderedItemsComponent } from './feature-modules/order-modules/components/ordered-items/ordered-items.component';
import { AfterOrderComponent } from './feature-modules/order-modules/components/after-order/after-order.component';


const routes: Routes = [
  // {
  //   path: '',
  //   component: MainComponent,
  //   canActivate: [AuthGuard],
  //   canActivateChild: [AuthGuard],
  //   children: [
  //     {
  //       path: 'profile',
  //       component: ProfileComponent
  //     },
  //     {
  //       path: 'cookeditem',
  //       component: CookedMenuComponent
  //     },
  //     {
  //       path: 'availableitem',
  //       component: AvailableItemComponent
  //     },
  //     {
  //       path: 'qrcode',
  //       component: QrGeneratorComponent
  //     },
  //     {
  //       path: 'add-items',
  //       component: ItemCreateComponent
  //     },
  //     {
  //       path: 'edit-item',
  //       component: ItemEditComponent
  //     },
  //     {
  //       path: '',
  //       component: DashboardComponent
  //     }
  //   ]
  // },
  // {
  //   path: 'login',
  //   component: LoginComponent,
  //   canActivate: [NonAuthGuard]
  // },
  // // {
  // //   path: 'register',
  // //   component: RegisterComponent,
  // //   canActivate: [NonAuthGuard]
  // // },
  // {
  //   path: 'forgot-password',
  //   component: ForgotPasswordComponent,
  //   canActivate: [NonAuthGuard]
  // },
  // {
  //   path: 'recover-password',
  //   component: RecoverPasswordComponent,
  //   canActivate: [NonAuthGuard]
  // },
  // {
  //   path: 'privacy-policy',
  //   component: PrivacyPolicyComponent,
  //   canActivate: [NonAuthGuard]
  // },
  // {
  //   path: 'main-menu',
  //   component: MenuItemComponent
  // },
  // {
  //   path: 'view-order',
  //   component: ViewOrderComponent
  // },


  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home'
  },
  {
    path: 'home',
    loadChildren: () => import('./feature-modules/feature.module').then(m => m.FeatureModules),
    // canActivate: [AuthGuard],
    // runGuardsAndResolvers: 'paramsOrQueryParamsChange',
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule),
    // canActivate: [NonAuthGuard],
    // runGuardsAndResolvers: 'paramsOrQueryParamsChange',
  },
  {
    path:'menu',
    component:MenuComponent
  },
  {
  path:'after-order/:id',
  component:AfterOrderComponent
  },
  {
    path:'myorder',
    component:OrderedItemsComponent
  },
  {path: '**', redirectTo: '/home', pathMatch: 'full'},


  
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy', useHash: true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
