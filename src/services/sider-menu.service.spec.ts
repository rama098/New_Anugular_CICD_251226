import { TestBed } from '@angular/core/testing';

import { SiderMenuService } from './sider-menu.service';

describe('SiderMenuService', () => {
  let service: SiderMenuService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SiderMenuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
