import { Routes } from '@angular/router';
import { LognPageComponent } from '../components/logn-page/logn-page.component';
import { MainLayoutComponent } from '../components/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LognPageComponent,
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('../components/home/home.component').then(
            (m) => m.HomeComponent,
          ),
      },
      {
        path: 'requisition',
        loadComponent: () =>
          import('../components/requisition/requisition.component').then(
            (m) => m.RequisitionComponent,
          ),
      },
      {
        path: 'menu',
        loadComponent: () =>
          import('../components/menu/menu.component').then(
            (m) => m.MenuComponent,
          ),
      },
      {
        path: 'subMenu',
        loadComponent: () =>
          import('../components/sub-menu/sub-menu.component').then(
            (m) => m.SubMenuComponent,
          ),
      },
      {
        path: 'role',
        loadComponent: () =>
          import('../components/role/role.component').then(
            (m) => m.ROleComponent,
          ),
      },
      {
        path: 'fileUpload',
        loadComponent: () =>
          import('../components/file-upload/file-upload.component').then(
            (m) => m.FileUploadComponent,
          ),
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
    ],
  },
];
