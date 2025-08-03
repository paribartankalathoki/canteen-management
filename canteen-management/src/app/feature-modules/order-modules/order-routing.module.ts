import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ViewOrderComponent} from "@/feature-modules/order-modules/components/view-order/view-order.component";
import { OrderedItemsComponent } from './components/ordered-items/ordered-items.component';
import { AfterOrderComponent } from './components/after-order/after-order.component';

const routes: Routes = [
  {
    path: 'view-order', component: ViewOrderComponent
  },
  {
    path: 'ordered-items', component: OrderedItemsComponent
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule { }
