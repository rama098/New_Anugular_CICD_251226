import { ComponentFixture, TestBed } from '@angular/core/testing';
<<<<<<< HEAD
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
=======
>>>>>>> a8b8030b8875ac72b7def8dca342e855e932c276

import { LognPageComponent } from './logn-page.component';

describe('LognPageComponent', () => {
  let component: LognPageComponent;
  let fixture: ComponentFixture<LognPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
<<<<<<< HEAD
      imports: [LognPageComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
=======
      imports: [LognPageComponent]
>>>>>>> a8b8030b8875ac72b7def8dca342e855e932c276
    })
    .compileComponents();

    fixture = TestBed.createComponent(LognPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
