import { Pageable } from '@/core/utils/common-pageable';
import {Component, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '@services/api.service';
import { OrderModel } from '../items-modules/models/order-model.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  tabledata: Array<OrderModel> = new Array<OrderModel>();
  // tabledata = [{
  //   item: 'samaosa',
  //   price: '20',
  //   quantity: '10'
  // }, {
  //   item: 'chaumin',
  //   price: '40',
  //   quantity: '8',
  // }, {
  //   item: 'aalu chop',
  //   price: '20',
  //   quantity: '9'
  // }]

  totalmenu: any;
  orderData: any;
  pageable: Pageable = new Pageable();
  page: number = 0;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {
  }

  ngOnInit( ): void {
    this.listOrder();
    this.countAllData();
  }

 
  listOrder(){
    this.apiService.getfiveOrderItem(this.page).subscribe(
      (response:any) => {
        console.log(response?.size);
        this.tabledata = response?.orders;
        this.pageable.size = response?.size;

      },
      (error:any) => {
        console.log(error);
      }
    )
  }

  countAllData(){
    this.apiService.countOrder().subscribe(
      (response:any) => {
        console.log(response)
        this.totalmenu = response;
      },
      error => {
        console.log(error)
      }
    )
  }

  navigate(){
    this.router.navigate(['/home/order-modules/view-order']);
  }
  
  navi(){
    this.router.navigate(['/menu'])
  }

  // onChangePage(page: number) {
  //   this.page = page;
  //   this.pageable.number = page;
  //   this.listOrder();
  // }
}
