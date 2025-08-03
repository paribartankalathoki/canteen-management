import { ItemModel } from '@/feature-modules/items-modules/models/item-model.model';
import { Component, OnInit } from '@angular/core';
import { ApiService } from '@services/api.service';
import { CartService } from '@services/cart.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
})
export class MenuComponent implements OnInit {
  // cardList: Array<ItemModel> = new Array<ItemModel>();
  public cardList: any;

  constructor(
    private apiService: ApiService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.listFood();
    //   this.apiService.listItem()
    //   .subscribe(res=>{
    //     this.cardList=res;

    //     this.cardList.forEach((a:any)=>{
    //       Object.assign(a,{quantity:1,total:a.price});
    //     });
    //   })
  }
  addtocart(item: any, $event: MouseEvent) {
    this.cartService.addtoCart(item);
    ($event.target as HTMLButtonElement).disabled = true;
  }
  listFood() {
    this.apiService.listItem().subscribe((response: any) => {
      // console.log('asdfasdfsda: ', response.item);
      this.cardList = response.item;

      this.cardList.forEach((a: any) => {
        Object.assign(a, { quantity: 1, total: a.price });
      });
    });
    //   this.apiService.listItem()
    //  .subscribe(res=>{
    //      this.cardList=res;

    //     this.cardList.forEach((a:any)=>{
    //       Object.assign(a,{quantity:1,total:a.price});
    //     });
    //  })
  }
}
