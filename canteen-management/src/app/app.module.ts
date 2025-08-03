import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from '@/app-routing.module';
import { AppComponent } from './app.component';
import { BlankComponent } from '@pages/blank/blank.component';
import { ProfileComponent } from '@pages/profile/profile.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';

import { registerLocaleData } from '@angular/common';
import localeEn from '@angular/common/locales/en';
import { MainMenuComponent } from '@pages/main-menu/main-menu.component';
import { SubMenuComponent } from '@pages/main-menu/sub-menu/sub-menu.component';
import { UserFooterComponent } from '@modules/user-footer/user-footer.component';

import { UserNavComponent } from '@modules/user-nav/user-nav.component';
import { MenuComponent } from './menu/menu.component';
import { RequestInterceptor } from '@/core/auth-interceptor/request-interceptor';
import { ThemeModule } from '@/base-layout/theme.module';
import { OrderedItemsComponent } from './feature-modules/order-modules/components/ordered-items/ordered-items.component';
import { AfterOrderComponent } from './feature-modules/order-modules/components/after-order/after-order.component';

registerLocaleData(localeEn, 'en-EN');

@NgModule({
  declarations: [
    AppComponent,
    BlankComponent,
    ProfileComponent,
    MainMenuComponent,
    AfterOrderComponent,
    SubMenuComponent,
    UserNavComponent,
    UserFooterComponent,
    MenuComponent,
    OrderedItemsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    ThemeModule.forRoot(),
    ToastrModule.forRoot({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: RequestInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
