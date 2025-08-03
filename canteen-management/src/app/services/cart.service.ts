import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  public itemList : any[] = [];
  public grandTotal = 0;
  public cardlist = new BehaviorSubject<any>([]);

  constructor() {}

  listItem() {
    return this.cardlist.asObservable();
  }
  getTotalPrice():number {
    this.itemList.map((a: any) => {
      this.grandTotal += a.total;
    });
    return this.grandTotal;
  }
  setProduct(product: any) {
    this.itemList.push(...product);
    this.cardlist.next(product);
  }
  addtoCart(product: any) {
    console.log(product);
    this.itemList.push(product);
    this.cardlist.next(this.itemList);
    this.getTotalPrice();
    // console.log(this.itemList);
  }

  
}
