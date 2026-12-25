import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RolesService {
  constructor(private http: HttpClient) {}

  Service_SaveRole(role: any) {
    return this.http.post('https://localhost:7103/api/Roles', role);
  }

  Service_ViewRole() {
    return this.http.get('https://localhost:7103/api/Roles');
  }

  Service_Delete(id: any) {
    return this.http.delete('', id);
  }
}
