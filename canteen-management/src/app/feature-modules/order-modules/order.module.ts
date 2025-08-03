import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderRoutingModule } from './order-routing.module';
import {ThemeModule} from "@/base-layout/theme.module";
import {ViewOrderComponent} from "@/feature-modules/order-modules/components/view-order/view-order.component";
import { OrderedItemsComponent } from './components/ordered-items/ordered-items.component';
import { AfterOrderComponent } from './components/after-order/after-order.component';

@NgModule({
  declarations: [
    ViewOrderComponent
  ],
  imports: [
    CommonModule,
    ThemeModule.forChild(),
    OrderRoutingModule
  ]
})
export class OrderModule { }
