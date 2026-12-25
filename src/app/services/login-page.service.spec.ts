import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { LoginPageService } from './login-page.service';

describe('LoginPageService', () => {
  let service: LoginPageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(LoginPageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
