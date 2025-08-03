import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '@services/api.service';

@Component({
  selector: 'app-available-item',
  templateUrl: './available-item.component.html',
  styleUrls: ['./available-item.component.scss']
})
export class AvailableItemComponent implements OnInit {
  options = ['AVAILABLE', 'COOKED'];
  cardData: any = [];
  selected: any;
  tableData:any;


  constructor(
    private apiService: ApiService, private router: Router
  ) { }

  ngOnInit(): void {
    this.listFood();
  }

  listFood(){
    this.apiService.listItem().subscribe(
      (response:any)=>{
        console.log("hi");
        this.cardData = response.item;
        console.log(this.cardData);
      },
      (error:any)=>{
        console.error(error);
      }
    )
  }

    edit(value:any){
      // this.router.navigate(['/home/item-modules/edit-item/',value]);
      
      console.log(value);
    }
    delete(id:string){
      if(confirm("Are you sure you want to delete.")){
        this.reloadComponent();
      this.apiService.delete(id).subscribe(
        (respose:any) =>{
            console.log(respose);
            this.listItems();
          },
          error =>{
            console.error(error);
          }
        )
      }
      
    }
  // listItems() {
  //   throw new Error('Method not implemented.');
  // }
  listItems(){
    this.apiService.listItem().subscribe(
      (response:any) =>{
        console.log(response);
        this.tableData = response.users;
      },
      (error:any)=>{console.error(error);}
    );
  }

  selectItem(status: any) {
    console.log("Test: ", status)
    this.apiService.onSelectedItems(status).subscribe(
      (response: any) => {
        console.log(response);
        this.cardData = response.item;
      },
      (error: any) => {
        console.error(error)
      }
    )
  }
  reloadComponent() {
    let currentUrl = this.router.url;
        this.router.routeReuseStrategy.shouldReuseRoute = () => false;
        this.router.onSameUrlNavigation = 'reload';
        this.router.navigate([currentUrl]);
    } 
  
}