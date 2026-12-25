import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RolesService } from '../../services/roles.service';
import { IRoles_Interfac } from '../../classes/RolesInter';
import { signal } from '@angular/core';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-role',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './role.component.html',
  styleUrl: './role.component.css',
})
export class ROleComponent implements OnInit {
  isedit = false;

  rolesList = signal<any[]>([]);

  roleForm: FormGroup = new FormGroup({
    RID: new FormControl(0),
    RName: new FormControl('', [Validators.required]),
    FullRName: new FormControl('', [Validators.required]),
    ROrder: new FormControl(0, [Validators.required]),
    Comment: new FormControl(''),
    RStatus: new FormControl('Active', [Validators.required]),
    AddedBy: new FormControl(''),
    AddedOn: new FormControl(new Date()),
    AssignedMenuSubMenu: new FormControl(''),
  });

  roleServ = inject(RolesService);

  ngOnInit(): void {
    this.ViewFun();
  }

  SaveFun() {
    debugger;
    if (this.roleForm.invalid) {
      this.roleForm.markAllAsTouched();
      return;
    }
    var roleDetails = this.roleForm.value;
    this.roleServ.Service_SaveRole(roleDetails).subscribe((res: any) => {
      if (res.success) {
        alert('Data Saved Succefully...!!');
      }
    });
  }
  ViewFun() {
    this.roleServ.Service_ViewRole().subscribe((res: any) => {
      const data = typeof res === 'string' ? JSON.parse(res) : res;
      this.rolesList.set(Array.isArray(data) ? data : [data]);
    });
  }

  editFun(item: any) {
    alert(item);
<<<<<<< HEAD
    this.roleForm.patchValue({
=======
    this.roleForm.setValue({
>>>>>>> a8b8030b8875ac72b7def8dca342e855e932c276
      RID: item.RID,
      RName: item.RName,
    });
  }
}
