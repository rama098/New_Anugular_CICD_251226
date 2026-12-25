import { TestBed } from '@angular/core/testing';
<<<<<<< HEAD
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
=======
>>>>>>> a8b8030b8875ac72b7def8dca342e855e932c276

import { SiderMenuService } from './sider-menu.service';

describe('SiderMenuService', () => {
  let service: SiderMenuService;

  beforeEach(() => {
<<<<<<< HEAD
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
=======
    TestBed.configureTestingModule({});
>>>>>>> a8b8030b8875ac72b7def8dca342e855e932c276
    service = TestBed.inject(SiderMenuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
