import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginPageService {

  constructor(private http: HttpClient) {

  }

  getLoginUser(LoginPageClass: any) {
    return this.http.post('https://localhost:7103/api/LoginPage', LoginPageClass);
  }
}
