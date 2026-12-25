import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MenuService } from '../../services/menu.service';
import { SiderMenuService } from '../../services/sider-menu.service';

import { IMenu } from '../../classes/menuInterface';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent implements OnInit {
  isedit = false;

  menuForm: FormGroup = new FormGroup({
    MenuId: new FormControl(0),
    MenuName: new FormControl('', [Validators.required]),
    Status: new FormControl(null, [Validators.required]),
    URL: new FormControl('', [Validators.required]),
    MenuOrder: new FormControl('', [Validators.required]),
    IconClass: new FormControl('', [Validators.required]),
    AddedBy: new FormControl(''),
    AddedOn: new FormControl(new Date()),
    UpdateBy: new FormControl(null),
    UpdatedOn: new FormControl(new Date()),
  });

  menuser = inject(MenuService);
  siderSer = inject(SiderMenuService);

  menuList: IMenu[] = [];

  ngOnInit(): void {
    this.getMenus();
  }
  getMenus() {
    this.siderSer.getAllMenus().subscribe((res: any) => {
      this.menuList = res;
    });
  }
  editMenu(item: any) {
    this.isedit = true;

    this.menuForm.setValue({
      MenuId: item.MenuId,
      MenuName: item.MenuName,
      Status: item.Status,
      URL: item.URL,
      MenuOrder: item.MenuOrder,
      IconClass: item.IconClass,
      AddedBy: item.AddedBy,
      AddedOn: item.AddedOn,
      UpdateBy: item.UpdateBy,
      UpdatedOn: item.UpdatedOn,
    });
  }
  clearFun() {
    this.menuForm.reset();
    this.isedit = false;
  }
  saveMenuDetails() {
    var detsils = this.menuForm.value;

    this.menuser.saveMenu(detsils).subscribe((res: any) => {
      if (res.msg == 'saved') {
        alert('Menu Saved Succesfully...!!');
        this.getMenus();
        this.siderSer.loadMenus();
        this.menuForm.reset();
      } else if (res.msg == 'updated') {
        alert('Update successfully...!!');
        this.siderSer.loadMenus();
        this.menuForm.reset();

        this.isedit = false;
      } else {
        alert('Somthing Went Wrong...!!');
      }
    });
  }

  deleteFun(id: number) {
    debugger;
    this.menuser.deleteMenu(id).subscribe((res: any) => {
      if (res.msg == 'delete') {
        alert('Menu deleted Successfully');
        this.getMenus();

        this.siderSer.loadMenus();
      }
    });
  }
}
