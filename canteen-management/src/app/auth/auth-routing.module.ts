import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {LoginComponent} from "@/auth/login/login.component";
import {ForgotPasswordComponent} from "@/auth/forgot-password/forgot-password.component";
import {NonAuthGuard} from "@/core/guards/non-auth.guard";

const routes: Routes = [
  {
    path: 'login', component: LoginComponent
  },
  {
      path: 'forgot-password',
      component: ForgotPasswordComponent,
      canActivate: [NonAuthGuard]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
