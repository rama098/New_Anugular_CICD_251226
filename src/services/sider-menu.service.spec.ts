import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { SiderMenuService } from './sider-menu.service';

describe('SiderMenuService', () => {
  let service: SiderMenuService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(SiderMenuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
