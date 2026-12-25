import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LognPageComponent } from './logn-page.component';

describe('LognPageComponent', () => {
  let component: LognPageComponent;
  let fixture: ComponentFixture<LognPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LognPageComponent]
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
