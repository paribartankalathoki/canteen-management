import {ModuleWithProviders, NgModule} from '@angular/core';
import { CommonModule } from '@angular/common';
import {MenuSidebarComponent} from "@/base-layout/components/menu-sidebar/menu-sidebar.component";
import {HeaderComponent} from "@/base-layout/components/header/header.component";
import {FooterComponent} from "@/base-layout/components/footer/footer.component";
import {ControlSidebarComponent} from "@/base-layout/components/control-sidebar/control-sidebar.component";
import {NgbModule} from "@ng-bootstrap/ng-bootstrap";
import {NgxPaginationModule} from "ngx-pagination";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {HttpClientModule} from "@angular/common/http";
import {PaginationComponent} from "@/core/components/pagination/pagination.component";
import {RouterModule} from "@angular/router";
import {CheckboxComponent} from "@/core/components/checkbox/checkbox.component";
import {SelectComponent} from "@/core/components/select/select.component";
import {DropdownMenuComponent} from "@/core/components/dropdown/dropdown-menu/dropdown-menu.component";
import {DropdownComponent} from "@/core/components/dropdown/dropdown.component";
import {ButtonComponent} from "@/core/components/button/button.component";
import {UserComponent} from "@/base-layout/components/header/user/user.component";
import {NotificationsComponent} from "@/base-layout/components/header/notifications/notifications.component";
import {MenuItemComponent} from "@/core/components/menu-item/menu-item.component";
import {NgSelectModule} from "@ng-select/ng-select";
import {QRCodeModule} from "angularx-qrcode";
import { NgxSpinnerModule } from 'ngx-spinner';

const BASE_MODULES: Array<any> = [
  NgbModule,
  NgxPaginationModule,
  FormsModule,
  ReactiveFormsModule,
  HttpClientModule,
  NgSelectModule,
  QRCodeModule,
  NgxSpinnerModule
];

const COMPONENTS: Array<any> = [
  HeaderComponent,
  FooterComponent,
  PaginationComponent,
  UserComponent,
  NotificationsComponent,
  MenuSidebarComponent,
  MenuItemComponent,
  ControlSidebarComponent,
  CheckboxComponent,
  SelectComponent,
  DropdownMenuComponent,
  DropdownComponent,
  ButtonComponent
];

@NgModule({
  imports: [CommonModule, ...BASE_MODULES, RouterModule],
  exports: [...BASE_MODULES, ...COMPONENTS],
  declarations: [...COMPONENTS],
  entryComponents: []
})
export class ThemeModule {
  static forRoot(): ModuleWithProviders<ThemeModule> {
    return <ModuleWithProviders<ThemeModule>>{
      ngModule: ThemeModule,
      providers: []
    };
  }

  static forChild(): ModuleWithProviders<ThemeModule> {
    return {
      ngModule: ThemeModule,
      providers: []
    };
  }
}
