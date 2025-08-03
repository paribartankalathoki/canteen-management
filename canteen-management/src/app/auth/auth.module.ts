import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import {RegisterComponent} from "@/auth/register/register.component";
import {RecoverPasswordComponent} from "@/auth/recover-password/recover-password.component";
import {PrivacyPolicyComponent} from "@/auth/privacy-policy/privacy-policy.component";
import {LoginComponent} from "@/auth/login/login.component";
import {ForgotPasswordComponent} from "@/auth/forgot-password/forgot-password.component";
import { ThemeModule } from '@/base-layout/theme.module';


@NgModule({
  declarations: [
    RegisterComponent,
    RecoverPasswordComponent,
    PrivacyPolicyComponent,
    LoginComponent,
    ForgotPasswordComponent
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    ThemeModule.forChild(),
  ]
})
export class AuthModule { }
