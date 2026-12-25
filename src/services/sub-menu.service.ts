import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SubMenuService {

  constructor(private http: HttpClient) { }

  saveSubmenus(submenu: any) {
    return this.http.post('https://localhost:7103/api/SubMenu', submenu);
  }

  getAllSubmenus()
  {
    return this.http.get('https://localhost:7103/api/SubMenu');
  }
}
