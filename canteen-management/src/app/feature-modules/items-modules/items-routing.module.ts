import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {AvailableItemComponent} from "@/feature-modules/items-modules/components/available-item/available-item.component";
import { ItemCreateComponent } from './components/item-create/item-create.component';
import { ItemEditComponent } from './components/item-edit/item-edit.component';

const routes: Routes = [
  {
    path:'available-items', component: AvailableItemComponent
  },
  {
    path:'add-item',component:ItemCreateComponent
  },
  {
    path: 'edit-item/:id', component: ItemEditComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ItemsRoutingModule { }
