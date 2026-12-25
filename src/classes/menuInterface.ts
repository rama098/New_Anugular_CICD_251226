import { SubMenu } from "./submenu";

export interface IMenu
{
    MenuId:number,
    MenuName:string,
    MenuOrder:number,
    Status:boolean,
    URL:string,
    AddedBy:string,
    AddedOn:Date,
    IconClass:string,
    UpdatedOn:Date,
    UpdateBy:string
}

export interface Menu {
  MenuName: string;
  URL?: string;
  IconClass?: string;
  isOpen?: boolean;
  SubMenus?: SubMenu[];
}