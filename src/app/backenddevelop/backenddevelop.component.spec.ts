import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BackenddevelopComponent } from './backenddevelop.component';

describe('BackenddevelopComponent', () => {
  let component: BackenddevelopComponent;
  let fixture: ComponentFixture<BackenddevelopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BackenddevelopComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BackenddevelopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
