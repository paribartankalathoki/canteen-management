import { Component, OnInit, ViewChild } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '@services/api.service';
import { ItemModel } from '../../models/item-model.model';

@Component({
  selector: 'app-item-edit',
  templateUrl: './item-edit.component.html',
  styleUrls: ['./item-edit.component.scss'],
})
export class ItemEditComponent implements OnInit {
  fileName: string = '';
  @ViewChild('fileUpload') fileUpload: any;
  fileOutputFormat: string = '';
  message: string = '';
  fileMsg: string = '';
  file: File | any;
  myForm: FormGroup = new FormGroup({});
  submitted: boolean | undefined;
  item: ItemModel = new ItemModel();
  routetable: any = {};
  items: any;
  fnamePattern: string = "^[a-zA-Z]{3,15}";
  pricePattern: string = "^[0-9]{2,4}";
  constructor(
    private apiService: ApiService,
    private router: Router,
    private formBuilder: FormBuilder,
    private activatedrouter: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.myForm = this.formBuilder.group({
      name: [undefined, [Validators.required, Validators.maxLength(10), Validators.minLength(3), Validators.pattern("^[a-z]$")]],
      price: [undefined, Validators.required, Validators.maxLength(10), Validators.minLength(3)],
      status: [undefined, Validators.required],
      image: [undefined, Validators.required],
    });
    this.initform();
    this.activatedrouter.params.subscribe((params) => {
      this.routetable = params['id'];
      this.getItemData();
    })

  }

  initform(): void {
    this.myForm = this.formBuilder.group({
      name: [this.item.name],
      price: [this.item.price],
      status: [this.item.status],
      image: [this.item.image]
    })

  }

  getItemData() {
    this.apiService.getUserDetailById(this.routetable).subscribe((items: any) => {
      this.setItemData(items);
      console.log(items)
    },
      error => {
        console.error(error)
      })
  }

  setItemData(items: ItemModel) {
    this.myForm.patchValue({
      name: items.name,
      price: items.price,
      status: items.status,
      image: items.image
    })
  }

  get forms(): { [key: string]: AbstractControl } {
    return this.myForm.controls;
  }

  oneditItem(items: any) {  //for posting the items
    this.submitted = true;
    this.reloadComponent();
    this.apiService.onSaveFile(this.myForm.get('image')?.value).subscribe({
      next: (response) => {
        console.log(response);
      }, error: (error) => {
        console.log(error);
      }
    });

    this.apiService.updateItem(this.routetable, items).subscribe(
      (response: any) => {
        console.log(response);
      }, error => {
        console.error(error);
      }
    );

   
      this.router.navigate(['/home/item-modules/available-items'])
    .then(() => {
      window.location.reload();
    });
 
  
  }
  onFileSelected(event: any) {
    this.fileUpload = event.item(0);
    this.myForm.patchValue({
      image: this.fileUpload
    });
  }
  reloadComponent() {
    let currentUrl = this.router.url;
        this.router.routeReuseStrategy.shouldReuseRoute = () => false;
        this.router.onSameUrlNavigation = 'reload';
        this.router.navigate([currentUrl]);
    } 
}
