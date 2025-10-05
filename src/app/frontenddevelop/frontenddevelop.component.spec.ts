import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrontenddevelopComponent } from './frontenddevelop.component';

describe('FrontenddevelopComponent', () => {
  let component: FrontenddevelopComponent;
  let fixture: ComponentFixture<FrontenddevelopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FrontenddevelopComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FrontenddevelopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
