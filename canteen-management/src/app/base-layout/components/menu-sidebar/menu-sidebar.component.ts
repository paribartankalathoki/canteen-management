import { Component, HostBinding, OnInit } from '@angular/core';

const BASE_CLASSES = 'main-sidebar elevation-4';

@Component({
  selector: 'app-menu-sidebar',
  templateUrl: './menu-sidebar.component.html',
  styleUrls: ['./menu-sidebar.component.scss'],
})
export class MenuSidebarComponent implements OnInit {
  @HostBinding('class') classes: string = BASE_CLASSES;
  public user: any;
  public menu = MENU;

  constructor() { }

  ngOnInit() { }
}

export const MENU = [
  {
    name: 'Dashboard',
    path: ['/'],
  },
  {
    name: 'Available Items',
    path: ['home/item-modules/available-items'],
  },
  {
    name: 'QR Code',
    path: ['/home/qr-code'],
  },
  {
    name: ' Ordered Item',
    path: ['/home/order-modules/view-order'],
  },
  // {
  //   name: 'Ordered item',
  //   path: ['/home/order-modules/ordered-items'],
  // },
  {
    name: 'Add Items',
    path: ['/home/item-modules/add-item'],
  }
  
];
