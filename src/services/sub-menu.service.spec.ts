import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { SubMenuService } from './sub-menu.service';

describe('SubMenuService', () => {
  let service: SubMenuService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(SubMenuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
