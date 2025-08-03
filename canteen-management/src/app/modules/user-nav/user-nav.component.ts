import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '@services/cart.service';

@Component({
  selector: 'app-user-nav',
  templateUrl: './user-nav.component.html',
  styleUrls: ['./user-nav.component.scss']
})
export class UserNavComponent implements OnInit {
 
  public totalItem:number=0;
  constructor( 
    private cartService: CartService) { }

  ngOnInit(): void {
    this.cartService.listItem().subscribe
      (response=>{
        this.totalItem=response.length;
      })
  }

}
