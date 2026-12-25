import { TestBed } from '@angular/core/testing';
<<<<<<< HEAD
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
=======
>>>>>>> a8b8030b8875ac72b7def8dca342e855e932c276

import { LoginPageService } from './login-page.service';

describe('LoginPageService', () => {
  let service: LoginPageService;

  beforeEach(() => {
<<<<<<< HEAD
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
=======
    TestBed.configureTestingModule({});
>>>>>>> a8b8030b8875ac72b7def8dca342e855e932c276
    service = TestBed.inject(LoginPageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
