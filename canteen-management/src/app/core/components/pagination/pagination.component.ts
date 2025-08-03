import { Pageable } from '@/core/utils/common-pageable';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
})
export class PaginationComponent {
  @Input() pageable: Pageable = new Pageable();

  page: number = 0;

  @Output() changePage = new EventEmitter();

  constructor() {}

  pageChanged(page: number) {
    this.page = page -1;
    this.changePage.emit(this.page);
  }
}
