import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginPageService } from '../../app/services/login-page.service';
import { LoginPageClass } from '../../classes/loginPage';
import { Router } from '@angular/router';
@Component({
  selector: 'app-logn-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './logn-page.component.html',
  styleUrl: './logn-page.component.css'
})
export class LognPageComponent implements OnInit {

  loginForm: FormGroup = new FormGroup({
    Id: new FormControl(0),
    userName: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required])
  });

  loginSer = inject(LoginPageService);
  router = inject(Router);


  ngOnInit(): void {

  }
  LoginFun() {
    debugger
    var sdds = this.loginForm.value;
    this.loginSer.getLoginUser(sdds).subscribe((res: any) => {
      if (res.message == "Invalid") {
        alert('Invalid User');
      } else if (res.message == "Login") {
        localStorage.setItem('token', res.Token);
        console.log(res.Token);
        this.router.navigate(['/home']);
      }
    });
  }

}
