import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { LognPageComponent } from './logn-page.component';

describe('LognPageComponent', () => {
  let component: LognPageComponent;
  let fixture: ComponentFixture<LognPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LognPageComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LognPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
