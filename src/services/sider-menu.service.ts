import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';
import { IMenu } from '../classes/menuInterface';
@Injectable({
  providedIn: 'root'
})
export class SiderMenuService {

  private menuSource = new BehaviorSubject<any[]>([]);
  menus$ = this.menuSource.asObservable();

  constructor(private http:HttpClient) { }

  getAllMenus():Observable<any>{
  
    return this.http.get<any[]>('https://localhost:7103/api/Menu');
  }
 
   loadMenus() {
    debugger
    this.getAllMenus().subscribe(res => {
      const activeMenus = res.filter((m:any) => m.Status === true).sort((a:any, b:any) => a.MenuOrder - b.MenuOrder);

      this.menuSource.next(activeMenus); 
    });
  }
}
