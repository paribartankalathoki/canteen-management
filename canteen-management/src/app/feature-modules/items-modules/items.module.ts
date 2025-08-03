import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemsRoutingModule } from './items-routing.module';
import {ThemeModule} from "@/base-layout/theme.module";
import {AvailableItemComponent} from "@/feature-modules/items-modules/components/available-item/available-item.component";
import {CookedMenuComponent} from "@/feature-modules/items-modules/components/available-item/cooked-menu/cooked-menu.component";
import {ItemCreateComponent} from "@/feature-modules/items-modules/components/item-create/item-create.component";
import {ItemEditComponent} from "@/feature-modules/items-modules/components/item-edit/item-edit.component";


@NgModule({
  declarations: [
    AvailableItemComponent,
    CookedMenuComponent,
    ItemCreateComponent,
    ItemEditComponent
  ],
  imports: [
    CommonModule,
    ThemeModule.forChild(),
    ItemsRoutingModule
  ]
})
export class ItemsModule { }
