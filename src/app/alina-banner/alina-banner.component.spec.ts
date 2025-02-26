import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlinaBannerComponent } from './alina-banner.component';

describe('AlinaBannerComponent', () => {
  let component: AlinaBannerComponent;
  let fixture: ComponentFixture<AlinaBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlinaBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlinaBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
