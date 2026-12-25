import { TestBed } from '@angular/core/testing';
<<<<<<< HEAD
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
=======
>>>>>>> a8b8030b8875ac72b7def8dca342e855e932c276

import { SubMenuService } from './sub-menu.service';

describe('SubMenuService', () => {
  let service: SubMenuService;

  beforeEach(() => {
<<<<<<< HEAD
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
=======
    TestBed.configureTestingModule({});
>>>>>>> a8b8030b8875ac72b7def8dca342e855e932c276
    service = TestBed.inject(SubMenuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
