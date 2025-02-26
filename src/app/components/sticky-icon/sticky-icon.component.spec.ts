import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StickyIconComponent } from './sticky-icon.component';

describe('StickyIconComponent', () => {
  let component: StickyIconComponent;
  let fixture: ComponentFixture<StickyIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StickyIconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StickyIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
