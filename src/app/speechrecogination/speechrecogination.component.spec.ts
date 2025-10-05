import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeechrecoginationComponent } from './speechrecogination.component';

describe('SpeechrecoginationComponent', () => {
  let component: SpeechrecoginationComponent;
  let fixture: ComponentFixture<SpeechrecoginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SpeechrecoginationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SpeechrecoginationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
