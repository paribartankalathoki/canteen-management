import {
  ItemModel
} from '@/feature-modules/items-modules/models/item-model.model';
import { OrderModel } from '@/feature-modules/items-modules/models/order-model.model';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '@services/api.service';
import { CartService } from '@services/cart.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-ordered-items',
  templateUrl: './ordered-items.component.html',
  styleUrls: ['./ordered-items.component.scss'],
})
export class OrderedItemsComponent implements OnInit {
  
  itemList: Array<OrderModel> = new Array<OrderModel>();
  public items: any[] = [];
  public grandTotal!: number;

  public ordered: any;

  orderedItemForm: FormGroup = new FormGroup({});

  totalAmount: number = 0;




  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private cartService: CartService,
    private location: Location,
    private router: Router
  ) {}

  ngOnInit(): void {
   
    this.cartService.listItem().subscribe((response) => {
      this.items = response;
      this.grandTotal = this.cartService.getTotalPrice();
    });
    this.orderedItemForm = this.formBuilder.group({
      orderedItems: this.formBuilder.array([]),
    });
    this.setItemsDetails(this.items);
    this.listOrder();
    this.location.replaceState('/menu');
  }
  
  listOrder() {
    this.apiService.onOrderItem().subscribe(
      (response: any) => {
        this.itemList = response.order;
      },
      (error: any) => {
        console.log(error);
      }
    );
  }

  initOrderedItems() {
    return this.formBuilder.group({
      id: [undefined, Validators.compose([Validators.required])],
      name: [undefined, Validators.compose([Validators.required])],
      price: [undefined, Validators.compose([Validators.required])],
      qty: [undefined, Validators.compose([Validators.required])],
      totalPrice: [undefined, Validators.compose([Validators.required])],
    });
  }

  setItemsDetails(items: any[]) {
    (this.orderedItemForm.get('orderedItems') as FormArray).clear();
    items?.forEach((v: any) => {
      (this.orderedItemForm.get('orderedItems') as FormArray).push(
        this.formBuilder.group({
          id: [v.id],
          name: [v.name],
          price: [v.price],
          qty: [v.quantity],
          totalPrice: [v.price * v.quantity],
          orderId:[v.orderId]
        })
      );
    });
    this.totalAmount = this.orderedItemForm
      .get('orderedItems')
      ?.value.map((v: any) => v.totalPrice)
      ?.reduce((a: number, b: number) => a + b, 0);
  }

  get orderedItems(): FormArray {
    return this.orderedItemForm.get('orderedItems') as FormArray;
  }

  onIncrementDecrementOrderItems(index: number, type: string) {
    let currentQuantity = this.orderedItemForm.get([
      'orderedItems',
      index,
      'qty',
    ])?.value;
    let currentPrice = this.orderedItemForm.get([
      'orderedItems',
      index,
      'price',
    ])?.value;
    let currentTotal = this.orderedItemForm.get([
      'orderedItems',
      index,
      'totalPrice',
    ])?.value;

    this.orderedItemForm
      .get(['orderedItems', index, 'qty'])
      ?.patchValue(
        type === 'increment'
          ? Number(currentQuantity + 1)
          : Number(Math.max(0, currentQuantity - 1))
      );
    this.orderedItemForm
      .get(['orderedItems', index, 'totalPrice'])
      ?.patchValue(
        type === 'increment'
          ? Number(currentTotal) + Number(currentPrice)
          : Math.max(
              0,
              Number(currentTotal) - Number(currentPrice)
            )
      );

    this.totalAmount = this.orderedItemForm
      .get('orderedItems')
      ?.value.map((v: any) => v.totalPrice)
      ?.reduce((a: number, b: number) => a + b, 0);
  }

  onOrderfood(list: any[]) {
    let result = list.filter((a) => a.qty > 0);
    this.apiService.onOrderList(result).subscribe(
      (response: any) => {
        this.router.navigate(['/after-order', response.orderId]);
      },
      (error) => {
        console.error(error);
      }
    );
  }
  

}
