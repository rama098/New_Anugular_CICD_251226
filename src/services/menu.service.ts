import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor(private http:HttpClient) { }

  saveMenu(menu:any){
    return this.http.post('https://localhost:7103/api/Menu',menu);
  }
  deleteMenu(id:number){
    return this.http.delete(`https://localhost:7103/api/Menu?id=${id}`);
  }
}
