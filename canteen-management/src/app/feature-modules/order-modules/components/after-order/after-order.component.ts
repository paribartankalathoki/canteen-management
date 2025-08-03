import { formatDate } from '@angular/common';
import { Component, OnInit  } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '@services/api.service';
import { OrderModel } from '@/feature-modules/items-modules/models/order-model.model';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from '@services/cart.service';
import { Location } from '@angular/common';


@Component({
  selector: 'app-after-order',
  templateUrl: './after-order.component.html',
  styleUrls: ['./after-order.component.scss']
})
export class AfterOrderComponent implements OnInit {
  orderId: any;
  // itemList: any;
  totalAmount: number = 0;
  today= new Date();
  jstoday = '';
  orderedmenu: Array<OrderModel> = new Array<OrderModel>();
  public items: any[] = [];
  public grandTotal!: number;
  public ordered: any;
  orderedItemForm: FormGroup = new FormGroup({});


  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private apiService: ApiService,
    private formBuilder: FormBuilder,
    private cartService: CartService,
    private location: Location,
  
  )
   {
    this.jstoday = formatDate(this.today, 'dd-MM-yyyy hh:mm:ss a', 'en-US', '+0530');
   }
  ngOnInit(): void {
    this.orderedItemForm = this.formBuilder.group({
      orderedItems: this.formBuilder.array([]),
    });
    this.getorderId();
    this.cartService.listItem().subscribe((response) => {
      this.items = response;
      this.grandTotal = this.cartService.getTotalPrice();
    });

    this.location.replaceState('/menu');
  }
  myDate: Date = new Date();
  getorderId() {
    this.activatedRoute.params.subscribe((params) => (this.orderId = params['id']))
    let orderplaced = this.orderId
    console.log(this.orderId)
    this.apiService.listOrderByOrderid(orderplaced).subscribe(
      (response:any) => {
        this.setItemsDetails(response.orders);
        console.log(response);
        this.orderedmenu = response.orders;
      },
      (error:any) => {
        console.log(error);
      }
    )
  }


  initOrderedItems() {
    return this.formBuilder.group({
      id: [undefined, Validators.compose([Validators.required])],
      name: [undefined, Validators.compose([Validators.required])],
      qty: [undefined, Validators.compose([Validators.required])],
      totalPrice: [undefined, Validators.compose([Validators.required])],
    });
  }

  setItemsDetails(items: any[]) {
    console.log('items: ', items);
    (this.orderedItemForm.get('orderedItems') as FormArray).clear();
    items?.forEach((v: any) => {
      console.log('vvvvvvvvvvvv: ', v);
      (this.orderedItemForm.get('orderedItems') as FormArray).push(
        this.formBuilder.group({
          totalPrice: [v?.totalPrice],
          orderId:[v.orderId]
        })
      );
    });
    console.log('this.orderedItemForm.get: ', this.orderedItemForm.get('orderedItems')?.value);
    this.totalAmount = this.orderedItemForm.get('orderedItems')?.value.map((v: any) => v.totalPrice)
      ?.reduce((a: number, b: number) => a + b, 0);

      console.log('this.totalAmount: ', this.totalAmount);
  }
  
}  
