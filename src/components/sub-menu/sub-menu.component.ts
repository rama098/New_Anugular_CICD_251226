import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MenuService } from '../../services/menu.service';
import { SiderMenuService } from '../../services/sider-menu.service';
import { IMenuDrop } from '../../classes/menuDropDwon';
import { SubMenuService } from '../../services/sub-menu.service';
import { ISubmenu } from '../../classes/submenu';
@Component({
  selector: 'app-sub-menu',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './sub-menu.component.html',
  styleUrl: './sub-menu.component.css'
})
export class SubMenuComponent implements OnInit {

  menuList: IMenuDrop[] = [];

  submenuList: ISubmenu[] = [];

  subMenuForm: FormGroup = new FormGroup({
    SubMenuId: new FormControl(0),
    SubMenuName: new FormControl('', [Validators.required]),
    Status: new FormControl('', [Validators.required]),
    URL: new FormControl('', [Validators.required]),
    SubMenuOrder: new FormControl(0, [Validators.required]),
    AddedBy: new FormControl(''),
    AddedOn: new FormControl(new Date()),
    UpdateBy: new FormControl(''),
    UpdatedOn: new FormControl(new Date()),
    MenuId: new FormControl(0, [Validators.required]),
    IconClass: new FormControl('', [Validators.required])
  });

  SideMenuServ = inject(SiderMenuService);
  subMenuSer = inject(SubMenuService);

  ngOnInit(): void {
    this.getMenus();
    this.getSubmenus();
  }

  saveSubMenu() {
    debugger
    var formsub = this.subMenuForm.value;

    this.subMenuSer.saveSubmenus(formsub).subscribe((res: any) => {
      if (res.msg == "saved") {
        alert("Data Saved Successfully...!");
        this.getSubmenus();
        this.getSubmenus();
        this.clearFun();
      }
    });

  }

  getSubmenus() {
    debugger
    this.subMenuSer.getAllSubmenus().subscribe((res: any) => {
      this.submenuList = res;
    });
  }
  getMenus() {
    this.SideMenuServ.getAllMenus().subscribe((res: IMenuDrop[]) => {
      this.menuList = res;
    });
  }

  clearFun() {
    this.subMenuForm.reset();
    // this.isedit = false;
  }
  deleteSubFun(Subid: number) {
    alert(Subid);
  }

  editSubMenu(item: any) {
    alert(item);

<<<<<<< HEAD
    this.subMenuForm.patchValue({
=======
    this.subMenuForm.setValue({
>>>>>>> a8b8030b8875ac72b7def8dca342e855e932c276
      SubMenuId: item.SubMenuId
    })
  }

}
