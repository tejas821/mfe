import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonAsset } from './common-asset';

describe('CommonAsset', () => {
  let component: CommonAsset;
  let fixture: ComponentFixture<CommonAsset>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonAsset],
    }).compileComponents();

    fixture = TestBed.createComponent(CommonAsset);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
