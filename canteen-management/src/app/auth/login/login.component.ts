import {Component, HostBinding, OnDestroy, OnInit, Renderer2} from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {ToastrService} from 'ngx-toastr';
import {ApiService} from "@services/api.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, OnDestroy {
  @HostBinding('class') class = 'login-box';
  public loginForm: FormGroup = new FormGroup({});
  public isAuthLoading: boolean = false;
  submitted: boolean = false;

  constructor(
    private renderer: Renderer2,
    private toastr: ToastrService,
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private router: Router
  ) {
  }

  get forms(): { [key: string]: AbstractControl } {
    return this.loginForm.controls;
  }

  ngOnInit() {
    this.renderer.addClass(
      document.querySelector('app-root'),
      'login-page'
    );
    this.loginForm = this.formBuilder.group({
      pin: [
        '',
        [Validators.required, Validators.minLength(4), Validators.maxLength(8)],
      ],
      studentId: [
        undefined,
        [Validators.required, Validators.minLength(2), Validators.maxLength(8)],
      ],
      latitude: [''],
      longitude: [''],
    });
  }

  async loginByAuth() {
    this.getCurrentLocation();
    this.submitted = true;
    if (this.loginForm.valid) {
      this.isAuthLoading = true;
      this.isAuthLoading = false;
    } else {
      this.submitted = false;
      this.toastr.error('Form is not valid !', 'Error Occurs');
      return;
    }

    this.apiService
      .onAuthenticate(this.loginForm.value)
      .subscribe({
        next: (data) => {
          // localStorage.setItem('pin', this.loginForm.value.pin);
          this.router.navigateByUrl('home/attendance-record/status');
        },
        error: (error) => {
          this.submitted = false;
          this.toastr.error('Something went wrong, unable to record attendance !', 'Error Occurs');
          console.log('Student Id or pin is invalid');
        }
      });
  }

  getCurrentLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.loginForm.patchValue({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      });
    } else {
      console.log('Geolocation is not allowed');
    }
  }

  ngOnDestroy() {
    this.renderer.removeClass(
      document.querySelector('app-root'),
      'login-page'
    );
  }
}
