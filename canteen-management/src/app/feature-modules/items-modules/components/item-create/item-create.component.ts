import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ApiService } from '@services/api.service';
@Component({
  selector: 'app-item-create',
  templateUrl: './item-create.component.html',
  styleUrls: ['./item-create.component.scss'],
})
export class ItemCreateComponent implements OnInit {
  fileName: string = '';
  @ViewChild('fileUpload') fileUpload: any;
  fileOutputFormat: string = '';
  message: string = '';
  fileMsg: string = '';
  file: File | any;
  myForm: FormGroup = new FormGroup({});
  submitted: boolean | undefined;
  fnamePattern: string = '^[a-zA-Z]{3,15}';
  pricePattern: string = '^[0-9]{2,4}';
  constructor(
    private apiService: ApiService,
    private router: Router,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    this.myForm = this.formBuilder.group({
      name: [
        undefined,
        [
          Validators.required,
          Validators.minLength(3),
          Validators.pattern(this.fnamePattern),
        ],
      ],
      price: [
        undefined,
        [
          Validators.required,
          Validators.minLength(2),
          Validators.pattern(this.pricePattern),
        ],
      ],
      status: [undefined, Validators.required],
      image: [undefined, Validators.required],
    });
  }

  get forms(): { [key: string]: AbstractControl } {
    return this.myForm.controls;
  }

  onaddItem(item: any) {
    //for posting the items
    this.submitted = true;
    console.log(item);
    this.apiService.onSaveFile(this.myForm.get('image')?.value).subscribe({
      next: (response) => {
        console.log(response);
      },
      error: (error) => {
        console.log(error);
      },
    });
    this.apiService.addItem(item).subscribe(
      (response: any) => {
        this.reloadComponent();
        // this.router.navigate(['sub-menu-1']);
        console.log(response);
      },
      (error) => {
        console.error(error);
      }
    );
  }
  // fileToUpload: File | null = null;

  onFileSelected(event: any) {
    this.fileUpload = event.item(0);
    this.myForm.patchValue({
      image: this.fileUpload,
    });
  }

  reloadComponent() {
    let currentUrl = this.router.url;
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
    this.router.onSameUrlNavigation = 'reload';
    this.router.navigate([currentUrl]);
  }
}
