import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SiderMenuService } from '../../../services/sider-menu.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {
  menus: any[] = [];

  constructor(private router: Router) { }

  sideMenuSer = inject(SiderMenuService);

  ngOnInit(): void {
    debugger


      this.sideMenuSer.menus$.subscribe(res => {
        this.menus = res;
      });

      this.sideMenuSer.loadMenus();
      
    }

  toggleMenu(menu: any) {
      this.menus.forEach(m => {
        if (m !== menu) {
          m.isOpen = false;
        }
      });
      menu.isOpen = !menu.isOpen;
    }

navigate(url: string) {
      this.router.navigate([url]);
    }
  // getMenus() {
  //   debugger
  //   this.sideMenuSer.getAllMenus().subscribe((res: any[]) => {
  //     this.menus = res
  //       .filter(menu => menu.Status === true).sort((a, b) => a.MenuOrder - b.MenuOrder);
  //   });
  // }

  logout() {
      localStorage.removeItem('token');
      this.router.navigate(['/']);
    }
}
