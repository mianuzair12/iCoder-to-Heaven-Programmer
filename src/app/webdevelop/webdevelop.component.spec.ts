import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebdevelopComponent } from './webdevelop.component';

describe('WebdevelopComponent', () => {
  let component: WebdevelopComponent;
  let fixture: ComponentFixture<WebdevelopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WebdevelopComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WebdevelopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
