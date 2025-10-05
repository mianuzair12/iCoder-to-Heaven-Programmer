import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtificialintelligenceComponent } from './artificialintelligence.component';

describe('ArtificialintelligenceComponent', () => {
  let component: ArtificialintelligenceComponent;
  let fixture: ComponentFixture<ArtificialintelligenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ArtificialintelligenceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ArtificialintelligenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
