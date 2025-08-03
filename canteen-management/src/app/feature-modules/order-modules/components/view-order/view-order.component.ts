import { Component, OnInit } from '@angular/core';
import { ItemModel } from '@/feature-modules/items-modules/models/item-model.model';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '@services/api.service';
import { Pageable } from '@/core/utils/common-pageable';
import { OrderModel } from '@/feature-modules/items-modules/models/order-model.model';

@Component({
  selector: 'app-view-order',
  templateUrl: './view-order.component.html',
  styleUrls: ['./view-order.component.scss']
})
export class ViewOrderComponent implements OnInit {
  orders: Array<OrderModel> =
    new Array<OrderModel>();



  pageable: Pageable = new Pageable();

  itemList: any;
  page: number = 0;

  
  constructor(
    private apiService: ApiService,
  ) { }

  ngOnInit(): void {
    this.listOrder();
  }

  listOrder(){
    this.apiService.getAllOrderItem(this.page).subscribe(
      (response:any) => {
        console.log(response);
        this.itemList = response?.orders;
        this.pageable.number = response?.pageNumber;
          this.pageable.numberOfElements = response?.numberOfElements;
          this.pageable.size = response?.size;
          this.pageable.totalElements = response?.total;
          this.pageable.totalPages = response?.totalPages;

      },
      (error:any) => {
        console.log(error);
      }
    )
  }

  removeOrders(id:any){
    if (confirm("are you sure to delete" + id)) {
      console.log("delete functionality")
      this.apiService.removeOrders(id).subscribe(
        (response: any) => {
          console.log(response);
          this.listOrder();
        }, (error: any) => {
          console.error(error);
        }
      );

    }
  }

  onChangePage(page: number) {
    this.page = page;
    this.pageable.number = page;
    this.listOrder();
  }


}
