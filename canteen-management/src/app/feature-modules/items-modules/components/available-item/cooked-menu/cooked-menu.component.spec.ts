import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CookedMenuComponent } from './cooked-menu.component';

describe('CookedMenuComponent', () => {
  let component: CookedMenuComponent;
  let fixture: ComponentFixture<CookedMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CookedMenuComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CookedMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
